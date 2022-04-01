const express = require("express");
const router = express();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("config");
const mysql = require("mysql2");

const { check, validationResult } = require("express-validator");

const connection = mysql.createPool(config.get("db"));

// @route     POST api/auth-seller/register
// @desc      Regiter a seller Return jwt
// @access    Public
router.post(
  "/register",
  [
    check("firstName", "Agregue un nombre válido").not().isEmpty(),
    check("lastName", "Agregue un apellido válido").not().isEmpty(),
    check("email", "Agregue un email válido").isEmail(),
    check("pass", "Agregue una contraseña válida").isLength({ min: 3 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const { firstName, lastName, email, pass } = req.body;

    const salt = await bcrypt.genSalt(10);

    let secure_pass = await bcrypt.hash(pass, salt);

    const seller = {
      firstName,
      lastName,
      email,
      pass: secure_pass,
    };

    new Promise(function (resolve, reject) {
      connection.query(
        "INSERT INTO SELLERCLIENT SET ?",
        seller,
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
        const payload = {
          user: {
            id: email,
          },
        };

        jwt.sign(
          payload,
          config.get("jwtSecret"),
          {
            expiresIn: 360000,
          },
          (err, token) => {
            if (err) throw err;

            return res.status(200).json({
              error: false,
              localId: email,
              token,
              expires: 360000,
            });
          }
        );
      })
      .catch((err) => {
        if (err) {
          if (err.code == "ER_DUP_ENTRY")
            return res
              .status(400)
              .json({ error: true, msg: "Email Ya Existe" });
          return res
            .status(400)
            .json({ error: true, msg: "No se puede registrar" });
        }
      });
  }
);

// @route     POST api/auth-seller/login
// @desc      Login seller return jwt
// @access    Public
router.post(
  "/login",
  [
    check("email", "Ingrese un email valído").isEmail(),
    check("pass", "Ingrese una contraseña valdída").isLength({ min: 6 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const { email, pass } = req.body;

    new Promise(function (resolve, reject) {
      connection.query(
        "SELECT * FROM `SELLERCLIENT` WHERE `email` = ?",
        email,
        function (err, results, fields) {
          if (err) {
            reject(err);
          } else {
            resolve(results);
          }
        }
      );
    })
      .then(async (user) => {
        if (user.length === 0) {
          return res.json({ error: true, msg: "Credenciales Incorrectas" });
        }
        const isMatch = await bcrypt.compare(pass, user[0].pass);
        if (!isMatch) {
          return res
            .status(400)
            .json({ error: true, msg: "Credenciales Incorrectas" });
        }
        const payload = {
          user: {
            id: email,
          },
        };

        jwt.sign(
          payload,
          config.get("jwtSecret"),
          {
            expiresIn: 3600000,
          },
          (err, token) => {
            if (err) throw err;
            return res.json({
              error: false,
              localId: email,
              token,
              expires: 3600000,
            });
          }
        );
      })
      .catch((err) => {
        if (err) {
          return res.json({ error: true, msg: "ERROR: " });
        }
      });
  }
);

module.exports = router;
