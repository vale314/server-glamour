const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");

const multer = require("multer");
const upload = multer();

const authClient = require("../middleware/auth");

const { check, validationResult } = require("express-validator");
const { findProduct } = require("../utils/findProduct");
const { isPurchase } = require("../utils/findPurchase");
const saveImgReview_ArrayDB = require("../utils/saveImgReviewDB");
const { findReview_Array } = require("../utils/findReview");

const connection = mysql.createPool(config.get("db"));

router.get("", async (req, res) => {
  const { ProductId, offset } = req.query;
  const resultReview = await findReview_Array(ProductId, connection, req, offset ? offset : 0);

  return res.json({
    error: false,
    result: [...resultReview],
  });
});

router.post(
  "",
  authClient,
  upload.array("photos", 2),
  [check("idProduct", "Agregue una idProduct válido").not().isEmpty()],
  [check("numStars", "Agregue una calificación válida").isNumeric({ max: 5, min: 3 })],
  [check("color", "Agregue un color válido").not().isEmpty()],
  [check("size", "Agregue un tamaño válido").not().isEmpty()],
  [check("reviewText", "Agregue una review válida").not().isEmpty()],
  [check("trueSize", "Agregue una respuesta true válida").not().isEmpty()],
  [check("waist", "Agregue una cintura válida").not().isEmpty()],
  [check("bust", "Agregue una busto válida").not().isEmpty()],
  [check("hips", "Agregue una cadera válida").not().isEmpty()],
  [check("weight", "Agregue un peso válida").not().isEmpty()],
  [check("height", "Agregue una altura válida").not().isEmpty()],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const { idProduct, numStars, color, size, reviewText, trueSize, waist, bust, hips, weight, height } = req.body;

    const { id } = req.user;

    const resultPurchase = await isPurchase({ idProduct, userId: id }, connection);

    if (resultPurchase.err || !resultPurchase.results)
      return res.status(400).json({ error: true, msg: "No se puede registrar la review" });

    const reviewInsert = {
      fkProduct: idProduct,
      fkUser: id,
      numStars,
      color,
      size,
      reviewText,
      trueSize,
      waist,
      bust,
      hips,
      weight,
      height,
    };

    new Promise(function (resolve, reject) {
      connection.query("INSERT INTO REVIEW SET ?", reviewInsert, function (err, results, fields) {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    })
      .then(async (results) => {
        const { insertId } = results;

        saveImgReview_ArrayDB(req.files, insertId, connection);

        return res.status(200).json({});
      })
      .catch((err) => {
        console.log(err);
        return res.status(400).json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
