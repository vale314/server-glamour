const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");
const uniqueFilename = require("unique-filename");
const concat = require("concat-stream");
const fs = require("fs");
const path = require("path");
const { check, validationResult } = require("express-validator");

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

router.post("/pipe", async (req, res) => {
  const chunks = [];

  req.on("data", (chunk) => {
    chunks.push(chunk);
  });

  req.on("end", () => {
    const data = Buffer.concat(chunks);
    const buffer = Buffer.from(data, "ascii");

    // console.log("Data: ", );
    var imgBase64 = buffer.toString("ascii");
    fs.writeFileSync("f6OJd7J.jpg", imgBase64, "binary");
    // fs.createWriteStream("request.jpg");
  });
});

router.post(
  "",
  [
    check("file", "Agregue un archivo válido").not().isEmpty(),
    check("title", "Agregue un título válido").not().isEmpty(),
    check("query", "Agregue una query válida").not().isEmpty(),
    check("store", "Agregue si es una tienda").not().isEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const { file, title, query, store } = req.body;

    var dir = "./public/img/ad";

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    var path1 = path.dirname(__dirname);
    var pathDir = "/public/img/ad";
    var nameFile = uniqueFilename(pathDir, "ad") + ".jpg";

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

    const ad = {
      title: title,
      nameFile,
      pathDir,
      queryText: query,
      store,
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
        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
