const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");
const setImg = require("../utils/setImg");

const multer = require("multer");
const upload = multer();

const { check, validationResult } = require("express-validator");
const authAdmin = require("../middleware/auth-admin");

const connection = mysql.createPool(config.get("db"));

router.get("", async (req, res) => {
  new Promise(function (resolve, reject) {
    connection.query(
      "SELECT * FROM `AD` LIMIT 1",
      function (err, results, fields) {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      }
    );
  })
    .then((resul) => {
      return res.json({
        error: false,
        ad: {
          url: resul[0].nameFile,
          title: resul[0].title,
          query: resul[0].queryText,
          store: resul[0].store,
        },
      });
    })
    .catch((err) => {
      if (err) {
        return res.json({ error: true, msg: "Error al traer banner" });
      }
    });
});

router.post(
  "",
  authAdmin,
  upload.single("photo"),
  [
    check("title", "Agregue un título válido").not().isEmpty(),
    check("query", "Agregue una query válida").not().isEmpty(),
    check("store", "Agregue si es una tienda").not().isEmpty(),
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

    const { title, query, store } = req.body;

    const resultSaveImg = await setImg.saveImgMulter(
      req.file.buffer,
      "ad",
      "ad"
    );

    if (resultSaveImg.err) {
      return res
        .status(400)
        .json({ error: true, msg: "No se puede registrar" });
    }

    const ad = {
      title: title,
      queryText: query,
      store,
      ...resultSaveImg,
    };

    new Promise(function (resolve, reject) {
      connection.query(
        "INSERT INTO AD SET ?",
        ad,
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

        setImg.removeImg(resultSaveImg.nameFile);

        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
