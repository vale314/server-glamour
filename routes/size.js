const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");
const uniqueFilename = require("unique-filename");
const fs = require("fs");
const path = require("path");
const { check, validationResult } = require("express-validator");

const connection = mysql.createPool(config.get("db"));

router.get("", async (_, res) => {
  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT * FROM SIZE ORDER BY orderBanner ASC`,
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
  [check("nameSize", "Agregue un título válido").not().isEmpty()],
  [check("orderBanner", "Agregue un título válido").not().isEmpty()],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const { nameSize, orderBanner } = req.body;

    const size = { nameSize, orderBanner };

    new Promise(function (resolve, reject) {
      connection.query(
        "INSERT INTO SIZE SET ?",
        size,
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
