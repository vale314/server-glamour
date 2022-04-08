const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");

const multer = require("multer");
const upload = multer();

const { check, validationResult } = require("express-validator");
const setImg = require("../utils/setImg");
const {
  desactivateCommit,
  rollbackTransction,
  activateCommit,
  endTransction,
  startTransction,
} = require("../utils/setAutocommit");
const saveSizeProductDB = require("../utils/saveSizeProductDB");

const authSeller = require("../middleware/auth-seller");
const saveTagProductDB = require("../utils/saveTagProductDB");
const saveProductImgArrayDB = require("../utils/saveImgArrayDB");

const connection = mysql.createPool(config.get("db"));

// @route     GET api/product
// @desc      Return Product
// @access    Public
router.get("", async (req, res) => {
  const { ProductId } = req.query;
  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT * FROM PRODUCT WHERE ProductId = "${ProductId}"`,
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

// @route     POST api/product
// @desc      Register Product
// @access    SELLER
router.post(
  "",
  authSeller,
  upload.array("photos", 10),
  [
    check("title", "Agregue un firstName válido").not().isEmpty(),
    check("price", "Agregue un precio válido").not().isEmpty(),
    check("currency", "Agregue una moneda válida").not().isEmpty(),
    check("daysToDelivery", "Agregue un dia válido").not().isEmpty(),
    check("numStars", "Agregue un estrellas válidas").not().isEmpty(),
    check("fkModel", "Agregue un modelo válido").not().isEmpty(),
    check("size_array", "Agregue un tamaño válido").not().isEmpty(),
    check("tag_array", "Agregue un tag válido").not().isEmpty(),
    check("fkStore", "Agregue una tienda válida").not().isEmpty().isNumeric(),
    check("fkCategorie", "Agregue una categoria válida").not().isEmpty(),

    check("style", "Agregue un estilo imagen válido").isIn([
      "sexy",
      "casual",
      "formal",
    ]),

    check("material", "Agregue un material imagen válido").isIn([
      "algodon",
      "polyester",
      "algodon/polyester",
      "ecologico",
    ]),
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

    if (!errors.isEmpty() || errorImg.length > 8) {
      return res.status(400).json({
        error: true,
        msg: "Campos Invalidos",
        errors: [...errors.array(), ...errorImg],
      });
    }

    let connection = mysql.createPool(config.get("db"));

    const {
      title,
      price,
      currency,
      daysToDelivery,
      numStars,
      fkModel,
      fkCategorie,
      size_array,
      tag_array,
      fkStore,
      style,
      material,
    } = req.body;

    const resuldesac = await startTransction(connection);

    if (resuldesac.err)
      return res
        .status(400)
        .json({ error: true, msg: "No se puede registrar" });

    const resultSaveImg = await setImg.saveImgMulter(
      req.files[0].buffer,
      "product",
      "product"
    );

    if (resultSaveImg.err) {
      return res
        .status(400)
        .json({ error: true, msg: "No se puede registrar" });
    }

    //preparar objeto a guardar
    const { id } = req.user;
    const product = {
      title,
      price,
      currency,
      daysToDelivery,
      numStars,
      fkModel,
      fkCategorie,
      fkSeller: id,
      fkStore,
      style,
      material,
      ...resultSaveImg,
    };

    new Promise(function (resolve, reject) {
      connection.query(
        "INSERT INTO PRODUCT SET ?",
        product,
        function (err, results, fields) {
          if (err) {
            reject(err);
          } else {
            resolve(results);
          }
        }
      );
    })

      //Save product
      .then(async (results) => {
        const { insertId } = results;

        endTransction(connection);
        const sz_array = JSON.parse(size_array);
        const tg_array = JSON.parse(tag_array);

        saveSizeProductDB(sz_array, insertId, connection);

        saveTagProductDB(tg_array, insertId, connection);

        const resultSaveProd = saveProductImgArrayDB(
          req.files.slice(1),
          insertId,
          connection
        );

        // // Si hay un error al guardar las imagenes
        // if (resultSaveProd)
        //   return res
        //     .status(400)
        //     .json({ error: true, msg: "No se puede registrar" });

        return res.status(200).json({});
      })

      //Catch error saveProduct
      .catch(async (err) => {
        rollbackTransction(connection);

        setImg.removeImg(resultSaveImg.nameFile);

        console.log(err);
        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
