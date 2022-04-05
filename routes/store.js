const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");

const { check, validationResult } = require("express-validator");
const saveImg = require("../utils/saveImg");
const authSeller = require("../middleware/auth-seller");

const connection = mysql.createPool(config.get("db"));

router.get("/all", async (_, res) => {
  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT StoreId AS id, title AS nameStore, nameFile, lowPrice, highPrice, currencySimbol, isDeluxe, numberStar, typeStore AS type, queryStore AS query FROM STORE`,
      function (err, results, fields) {
        if (err) {
          console.log(err);
          reject(err);
        } else {
          resolve(results);
        }
      }
    );
  })
    .then((result) => {
      return res.json({
        error: false,
        result: result,
      });
    })
    .catch((err) => {
      if (err) {
        return res.json({ error: true, msg: "Error al traer los datos" });
      }
    });
});

router.get("/", authSeller, async (req, res) => {
  const { id } = req.user;

  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT StoreId AS id, title AS nameStore, nameFile, lowPrice, highPrice, currencySimbol, isDeluxe, numberStar, typeStore AS type, queryStore AS query FROM STORE WHERE fkSeller = "${id}"`,
      function (err, results, fields) {
        if (err) {
          console.log(err);
          reject(err);
        } else {
          resolve(results);
        }
      }
    );
  })
    .then((result) => {
      return res.json({
        error: false,
        result: result,
      });
    })
    .catch((err) => {
      if (err) {
        return res.json({ error: true, msg: "Error al traer los datos" });
      }
    });
});

router.post(
  "",
  authSeller,
  [check("title", "Agregue un título de tienda válido").not().isEmpty()],
  [check("lowPrice", "Agregue un precio bajo válido").not().isEmpty()],
  [check("highPrice", "Agregue un alto bajo válido").not().isEmpty()],
  [check("queryStore", "Agregue un store valido válido").not().isEmpty()],
  [check("file", "Agregue una imagen válido").not().isEmpty()],

  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const { title, lowPrice, highPrice, queryStore, file } = req.body;

    //save store img
    const resultSaveImg = await saveImg(file, "store", "store");

    if (resultSaveImg.err) {
      return res
        .status(400)
        .json({ error: true, msg: "No se puede registrar" });
    }

    const { id } = req.user;
    const store = {
      fkSeller: id,
      title,
      lowPrice,
      highPrice,
      queryStore,
      ...resultSaveImg,
    };

    new Promise(function (resolve, reject) {
      connection.query(
        "INSERT INTO STORE SET ?",
        store,
        function (err, results, fields) {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        }
      );
    })
      .then(() => {
        return res.status(200).json({});
      })
      .catch((err) => {
        console.log(err);
        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
