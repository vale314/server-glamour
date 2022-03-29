const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");
const uniqueFilename = require("unique-filename");
const fs = require("fs");
const path = require("path");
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
  [
    check("file", "Agregue un archivo válido").not().isEmpty(),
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

    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const {
      file,
      title,
      query,
      store,
      type,
      orderBanner,
      componentBanner,
      pageBanner,
    } = req.body;

    var dir = "./public/img/banner";

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    var path1 = path.dirname(__dirname);
    var pathDir = "/public/img/banner";
    var nameFile = uniqueFilename(pathDir, "banner") + ".jpg";

    var data = file.replace(/^data:image\/\w+;base64,/, "");

    var buf = Buffer.from(data, "base64");

    fs.writeFile(path1 + nameFile, buf, "binary", function (err) {
      if (err) {
        console.log("Error File Add: " + err);

        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      }
    });

    const banner = {
      title: title,
      nameFile,
      pathDir,
      queryText: query,
      typeBanner: type,
      store,
      orderBanner,
      componentBanner,
      pageBanner,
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
        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
