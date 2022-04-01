const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");

const { check, validationResult } = require("express-validator");
const saveImg = require("../utils/saveImg");

const connection = mysql.createPool(config.get("db"));

// @route     GET api/model/all
// @desc      Return all models
// @access    Public
router.get("/all", async (req, res) => {
  const { ModelId } = req.query;
  new Promise(function (resolve, reject) {
    connection.query(`SELECT * FROM MODEL`, function (err, results, fields) {
      if (err) {
        console.log(err);
        reject(err);
      } else {
        resolve(results);
      }
    });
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

// @route     GET api/model/
// @desc      Return all models
// @access    Public
router.get("", async (req, res) => {
  const { ModelId } = req.query;
  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT * FROM MODEL WHERE ModelId = "${ModelId}"`,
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

// @route     POST api/model
// @desc      Register Model
// @access    Admin
router.post(
  "",
  [check("firstName", "Agregue un firstName válido").not().isEmpty()],
  [check("username", "Agregue un username válido").not().isEmpty()],
  [check("lastName", "Agregue un lastName válido").not().isEmpty()],
  [check("email", "Agregue un email válido").not().isEmpty()],
  [check("fileImg", "Agregue un imagen válido").not().isEmpty()],
  [check("height", "Agregue un height válido").not().isEmpty()],
  [check("waist", "Agregue un waist válido").not().isEmpty()],
  [check("bust", "Agregue un bust válido").not().isEmpty()],
  [check("hips", "Agregue un hips válido").not().isEmpty()],
  [check("fkSize", "Agregue un fkSize válido").not().isEmpty()],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const {
      firstName,
      username,
      lastName,
      email,
      fileImg,
      height,
      waist,
      bust,
      hips,
      fkSize,
    } = req.body;

    saveImg(fileImg, "model", "model")
      .then((resSaveImg) => {
        const model = {
          firstName,
          username,
          lastName,
          email,
          height,
          waist,
          bust,
          hips,
          fkSize,
          ...resSaveImg,
        };

        new Promise(function (resolve, reject) {
          connection.query(
            "INSERT INTO MODEL SET ?",
            model,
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

          //Catch error saveModel
          .catch((err) => {
            console.log(err);
            return res
              .status(400)
              .json({ error: true, msg: "No se puede registrar" });
          });
      })
      //Catch error SaveImg
      .catch((err) => {
        console.log(err);
        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
