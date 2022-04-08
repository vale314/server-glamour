const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");

const multer = require("multer");
const upload = multer();

const authAdmin = require("../middleware/auth-admin");
const setImg = require("../utils/setImg");

const { check, validationResult } = require("express-validator");

const connection = mysql.createPool(config.get("db"));

router.get("", async (req, res) => {
  const { pageBanner, componentBanner } = req.query;

  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT AdId AS id, title, nameFile, typeBanner AS type, queryText AS query, store FROM BANNER WHERE pageBanner = "${pageBanner}" AND componentBanner = "${componentBanner}" ORDER BY orderBanner ASC LIMIT 10`,
      function (err, results, fields) {
        if (err) {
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
    check("type", "Agregue un tipo válido").not().isEmpty(),
    check("orderBanner", "Agregue un orden válido").not().isEmpty(),
    check("componentBanner", "Agregue un componente válido").not().isEmpty(),
    check("pageBanner", "Agregue un componente válido").not().isEmpty(),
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

    const {
      title,
      query,
      store,
      type,
      orderBanner,
      componentBanner,
      pageBanner,
    } = req.body;

    const resultSaveImg = await setImg.saveImgMulter(
      req.file.buffer,
      "banner",
      "banner"
    );

    if (resultSaveImg.err) {
      return res
        .status(400)
        .json({ error: true, msg: "No se puede registrar" });
    }

    const banner = {
      title: title,
      queryText: query,
      typeBanner: type,
      store,
      orderBanner,
      componentBanner,
      pageBanner,
      ...resultSaveImg,
    };

    new Promise(function (resolve, reject) {
      connection.query(
        "INSERT INTO BANNER SET ?",
        banner,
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
