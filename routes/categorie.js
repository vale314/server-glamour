const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");
const multer = require("multer");
const upload = multer();
const uniqueFilename = require("unique-filename");
const fs = require("fs");
const path = require("path");
const { check, validationResult } = require("express-validator");
const { saveImgMulter } = require("../utils/setImg");

const connection = mysql.createPool(config.get("db"));

// @route     GET api/categorie/categories
// @desc      Return all main categories e.g [MEN, WOMEN, HOME]
// @access    Public
router.get("/categories", async (req, res) => {
  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT DISTINCT pageCategorie AS categorie FROM CATEGORIE`,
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
        return res.json({ error: true, msg: "Error al traer banner" });
      }
    });
});

// @route     GET api/categorie/categorie
// @desc      Return all secundary categories with mainCategori e.g send[MEN] recive [VAQUEROS, PANTALONES, ABRIGOS]
// @access    Public
router.get("/categorie", async (req, res) => {
  const { pageCategorie } = req.query;

  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT DISTINCT nameCategorie AS categorie, nameCategorie AS query, nameFileImg AS nameFile, CategorieId AS id, pageCategorie FROM
        CATEGORIE where pageCategorie = "${pageCategorie}"`,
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
        return res.json({ error: true, msg: "Error al traer banner" });
      }
    });
});

// @route     GET api/categorie
// @desc      NOT USED
// @access    Public
router.get("", async (req, res) => {
  const { pageCategorie } = req.query;

  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT CategorieId AS id, nameCategorie AS categorie, pageCategorie, nameFileImg, nameFileIcon FROM CATEGORIE WHERE pageCategorie = "${pageCategorie}" ORDER BY orderBanner`,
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
        return res.json({ error: true, msg: "Error al traer banner" });
      }
    });
});

// @route     POST api/categorie
// @desc      Send register new categorie
// @access    ADMIN
router.post(
  "",
  upload.array("photos", 2),
  [
    check("nameCategorie", "Agregue un título válido").not().isEmpty(),
    check("pageCategorie", "Agregue una query válida").not().isEmpty(),
    check("orderBanner", "Agregue un archivo válido").not().isEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);

    let errorImg = [];

    if (!Array.isArray(req.files) || req.files.length < 2) {
      let aux = {
        msg: "Agregue unas imagenes válidas",
        param: "photos",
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

    const { nameCategorie, pageCategorie, orderBanner } = req.body;

    const resultSaveImg = await saveImgMulter(
      req.files[0].buffer,
      "categorie",
      "categorie"
    );

    if (resultSaveImg.err) {
      return res
        .status(400)
        .json({ error: true, msg: "No se puede registrar" });
    }

    //save store img
    const resultSaveIcon = await saveImgMulter(
      req.files[1].buffer,
      "categorie",
      "categorie"
    );

    if (resultSaveIcon.err) {
      return res
        .status(400)
        .json({ error: true, msg: "No se puede registrar" });
    }

    const categorie = {
      nameCategorie,
      pageCategorie,
      orderBanner,
      nameFileImg: resultSaveImg.nameFile,
      nameFileIcon: resultSaveIcon.nameFile,
      pathDirImg: resultSaveImg.pathDir,
      pathDirIcon: resultSaveIcon.pathDir,
    };

    new Promise(function (resolve, reject) {
      connection.query(
        "INSERT INTO CATEGORIE SET ?",
        categorie,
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
