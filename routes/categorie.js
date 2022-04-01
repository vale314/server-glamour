const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");
const uniqueFilename = require("unique-filename");
const fs = require("fs");
const path = require("path");
const { check, validationResult } = require("express-validator");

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
  [
    check("nameCategorie", "Agregue un título válido").not().isEmpty(),
    check("pageCategorie", "Agregue una query válida").not().isEmpty(),
    check("fileImg", "Agregue un archivo válido").not().isEmpty(),
    check("fileIcon", "Agregue un archivo válido").not().isEmpty(),
    check("orderBanner", "Agregue un archivo válido").not().isEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const { nameCategorie, pageCategorie, fileImg, fileIcon, orderBanner } =
      req.body;

    var dir = "./public/img/categorie";

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    var path1 = path.dirname(__dirname);
    var pathDir = "/public/img/categorie";
    var nameFile = uniqueFilename(pathDir, "categorie") + ".jpg";
    var nameFile2 = uniqueFilename(pathDir, "categorie") + ".jpg";

    var data = fileImg.replace(/^data:image\/\w+;base64,/, "");
    var data1 = fileIcon.replace(/^data:image\/\w+;base64,/, "");

    var buf = Buffer.from(data, "base64");
    var buf1 = Buffer.from(data1, "base64");

    fs.writeFile(path1 + nameFile, buf, "binary", function (err) {
      if (err) {
        console.log("Error File Add: " + err);

        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      }
    });

    fs.writeFile(path1 + nameFile2, buf1, "binary", function (err) {
      if (err) {
        console.log("Error File Add: " + err);

        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      }
    });

    const categorie = {
      nameCategorie,
      pageCategorie,
      orderBanner,
      nameFileImg: nameFile,
      nameFileIcon: nameFile2,
      pathDirImg: pathDir,
      pathDirIcon: pathDir,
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
