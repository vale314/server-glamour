const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");

const { check, validationResult } = require("express-validator");
const saveImg = require("../utils/saveImg");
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
  [check("title", "Agregue un firstName válido").not().isEmpty()],
  [check("file", "Agregue un titulo válido").not().isEmpty()],
  [check("price", "Agregue un precio válido").not().isEmpty()],
  [check("currency", "Agregue una moneda válida").not().isEmpty()],
  [check("daysToDelivery", "Agregue un dia válido").not().isEmpty()],
  [check("numStars", "Agregue un estrellas válidas").not().isEmpty()],
  [check("fkModel", "Agregue un modelo válido").not().isEmpty()],
  [check("size_array", "Agregue un tamaño válido").not().isEmpty()],
  [check("tag_array", "Agregue un tag válido").not().isEmpty()],
  [check("img_array", "Agregue un arreglo de imagenes válido").not().isEmpty()],
  [check("fkStore", "Agregue una tienda válida").not().isEmpty()],
  [check("fkCategorie", "Agregue una categoria válida").not().isEmpty()],
  [
    check("style", "Agregue un estilo imagen válido").isIn([
      "sexy",
      "casual",
      "formal",
    ]),
  ],
  [
    check("material", "Agregue un material imagen válido").isIn([
      "algodon",
      "polyester",
      "algodon/polyester",
      "ecologico",
    ]),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    let connection = mysql.createPool(config.get("db"));

    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const {
      title,
      file,
      price,
      currency,
      daysToDelivery,
      numStars,
      fkModel,
      fkCategorie,
      size_array,
      tag_array,
      img_array,
      fkStore,
      style,
      material,
    } = req.body;

    // saveSizeProductDB(size_array);

    const resuldesac = await startTransction(connection);
    if (resuldesac.err)
      return res
        .status(400)
        .json({ error: true, msg: "No se puede registrar" });

    //save main img
    const resultSaveImg = await saveImg(file, "product", "product");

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

        saveSizeProductDB(size_array, insertId, connection);

        saveTagProductDB(tag_array, insertId, connection);

        const resultSaveProd = saveProductImgArrayDB(
          img_array,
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

        console.log(err);
        return res
          .status(400)
          .json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
