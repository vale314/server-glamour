const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");

const multer = require("multer");
const upload = multer();

const { check, validationResult } = require("express-validator");

const setImg = require("../utils/setImg");
const authAdmin = require("../middleware/auth-admin");

const connection = mysql.createPool(config.get("db"));

router.post(
  "",
  authAdmin,
  upload.single("photo"),
  [check("title", "Agregue un titulo válido").not().isEmpty()],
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

    const { title } = req.body;

    const resultSaveImg = await setImg.saveImgMulter(req.file.buffer, "brand", "brand");

    if (resultSaveImg.err) {
      return res.status(400).json({ error: true, msg: "No se puede registrar" });
    }

    const brand = {
      title,
      ...resultSaveImg,
    };

    new Promise(function (resolve, reject) {
      connection.query("INSERT INTO BRAND SET ?", brand, function (err, results, fields) {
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

router.get("", async (req, res) => {
  new Promise(function (resolve, reject) {
    connection.query(`SELECT title AS brand, nameFile FROM BRAND LIMIT 10`, function (err, results, fields) {
      if (err) {
        reject(err);
      } else {
        resolve(results);
      }
    });
  })
    .then(async (result) => {
      const nameHost = req.headers.host;
      const nameProtocol = req.protocol;

      ansSearch = await Promise.all(
        result.map((ans, id) => {
          const res = {
            ...ans,
            id,
            img: nameProtocol + "://" + nameHost + ans.nameFile,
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
        return res.json({ error: true, msg: "Error al traer banner" });
      }
    });
});

module.exports = router;
