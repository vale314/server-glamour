const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");

const { check, validationResult } = require("express-validator");
const setImg = require("../utils/setImg");
const authSeller = require("../middleware/auth-seller");

const connection = mysql.createPool(config.get("db"));

const multer = require("multer");
const upload = multer();

router.get("/all", async (req, res) => {
  let { offset, isDeluxe } = req.query;

  offset = offset == undefined ? 0 : offset;

  let queryText = "";

  if (isDeluxe)
    queryText = `SELECT StoreId AS id, title AS nameStore, nameFile, lowPrice, highPrice, currencySimbol, isDeluxe, numberStar, typeStore AS type, queryStore AS query FROM STORE WHERE isDeluxe="1" LIMIT ${
      offset * 8
    }, ${(offset + 1) * 8 - 1}`;
  else
    queryText = `SELECT StoreId AS id, title AS nameStore, nameFile, lowPrice, highPrice, currencySimbol, isDeluxe, numberStar, typeStore AS type, queryStore AS query FROM STORE LIMIT ${
      offset * 8
    }, ${(offset + 1) * 8 - 1}`;

  new Promise(function (resolve, reject) {
    connection.query(queryText, function (err, results, fields) {
      if (err) {
        console.log(err);
        reject(err);
      } else {
        resolve(results);
      }
    });
  })
    .then(async (result) => {
      const nameHost = req.headers.host;
      const nameProtocol = req.protocol;

      let ansSearch = await Promise.all(
        result.map((ans) => {
          const res = {
            ...ans,
            srcImage: nameProtocol + "://" + nameHost + ans.nameFile,
          };

          return res;
        })
      );

      return res.json({
        error: false,
        result: ansSearch,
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
  upload.single("photo"),
  authSeller,
  [
    check("title", "Agregue un título de tienda válido").not().isEmpty(),
    check("lowPrice", "Agregue un precio bajo válido").not().isEmpty(),
    check("highPrice", "Agregue un alto bajo válido").not().isEmpty(),
    check("queryStore", "Agregue un store valido válido").not().isEmpty(),
  ],

  async (req, res) => {
    const errors = validationResult(req);

    let errorImg = [];

    if (req.file == undefined) {
      let aux = {
        msg: "Agregue una imagen válida",
        param: "photo",
        location: "body",
      };
      errorImg.push(aux);
    }

    if (!errors.isEmpty() || errorImg.length > 0) {
      return res.status(400).json({
        error: true,
        msg: "Campos Invalidos",
        errors: [...errors.array(), ...errorImg],
      });
    }

    const { title, lowPrice, highPrice, queryStore } = req.body;

    //save store img
    const resultSaveImg = await setImg.saveImgMulter(req.file.buffer, "store", "store");

    if (resultSaveImg.err) {
      return res.status(400).json({ error: true, msg: "No se puede registrar" });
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
      connection.query("INSERT INTO STORE SET ?", store, function (err, results, fields) {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    })
      .then(() => {
        return res.status(200).json({});
      })
      .catch((err) => {
        console.log(err);

        setImg.removeImg(resultSaveImg.nameFile);

        return res.status(400).json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
