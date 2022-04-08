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
  authAdmin,
  upload.single("photo"),
  [check("firstName", "Agregue un firstName válido").not().isEmpty()],
  [check("username", "Agregue un username válido").not().isEmpty()],
  [check("lastName", "Agregue un lastName válido").not().isEmpty()],
  [check("email", "Agregue un email válido").not().isEmpty()],
  [check("height", "Agregue un height válido").not().isEmpty()],
  [check("waist", "Agregue un waist válido").not().isEmpty()],
  [check("bust", "Agregue un bust válido").not().isEmpty()],
  [check("hips", "Agregue un hips válido").not().isEmpty()],
  [check("fkSize", "Agregue un fkSize válido").not().isEmpty()],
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
      firstName,
      username,
      lastName,
      email,
      height,
      waist,
      bust,
      hips,
      fkSize,
    } = req.body;

    const resultSaveImg = await setImg.saveImgMulter(
      req.file.buffer,
      "model",
      "model"
    );

    if (resultSaveImg.err) {
      console.log(err);
      return res
        .status(400)
        .json({ error: true, msg: "No se puede registrar" });
    }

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
      ...resultSaveImg,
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

        setImg.removeImg(resultSaveImg.nameFile);

        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
