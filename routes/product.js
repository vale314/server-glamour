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
const { findSizes_ProductArray } = require("../utils/findSizes");
const { findTags_ProductArray } = require("../utils/findTags");
const { findImgArray_Array } = require("../utils/findImgArray");
const { findModel_Json } = require("../utils/findModel");
const { returnBanner_Json } = require("../utils/returnBanner");
const { findSeller_Json } = require("../utils/findSeller");
const { findReview_Array, countReviews } = require("../utils/findReview");
const { findBrand } = require("../utils/findBrand");
const validStore = require("../utils/validStore");

const connection = mysql.createPool(config.get("db"));

// `SELECT PRODUCT.ProductId AS id, title, PRODUCT.nameFile, PRODUCT.price, PRODUCT.currency, PRODUCT.daysToDelivery, PRODUCT.numStars, MODEL.ModelId AS id, MODEL.nameFile, MODEL.height, MODEL.waist, MODEL.bust, MODEL.hips FROM PRODUCT INNER JOIN MODEL ON PRODUCT.fkModel=MODEL.ModelId WHERE ProductId="${ProductId}"`,
// @route     GET api/product
// @desc      Return Product
// @access    Public
router.get("", async (req, res) => {
  const { ProductId } = req.query;
  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT ProductId AS id, title, nameFile, price, currency, daysToDelivery, numStars, fkModel, fkSeller, fkCategorie FROM PRODUCT WHERE ProductId="${ProductId}"`,
      function (err, results, fields) {
        if (err) {
          console.log(err);
          reject(err);
        } else {
          resolve(results.length > 0 ? results[0] : []);
        }
      }
    );
  })
    .then(async (result) => {
      if (result.length < 1) return res.json({ error: false, result: [] });

      const nameHost = req.headers.host;

      const resultSizes = await findSizes_ProductArray(ProductId, connection);
      const resultTag = await findTags_ProductArray(ProductId, connection);
      const resultImgArray = await findImgArray_Array(ProductId, connection, req);
      const resultModel = await findModel_Json(result.fkModel, connection, req);
      const resultBanner = await returnBanner_Json(result.fkCategorie, connection, req);
      const resultSeller = await findSeller_Json(result.fkSeller, connection);
      const resultReview = await findReview_Array(ProductId, connection, req);
      const resultCountReview = await countReviews(ProductId, connection);

      const ans = {
        ...result,
        ...resultSeller,
        numComments: resultCountReview.results,
        numReviews: resultCountReview.results,
        img: nameHost + result.nameFile,
        sizes: resultSizes,
        tags: resultTag,
        imgArray: resultImgArray,
        model: { ...resultModel },
        banner: { ...resultBanner },
        reviews: [...resultReview],
      };

      return res.json({
        error: false,
        result: [ans],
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
    check("brand", "Agregue una marca válida").not().isEmpty(),
    check("pageCategorie", "Agregue una pageCategoria válida").not().isEmpty(),
    check("fkModel", "Agregue un modelo válido").not().isEmpty(),
    check("size_array", "Agregue un tamaño válido").not().isEmpty(),
    check("tag_array", "Agregue un tag válido").not().isEmpty(),
    check("fkStore", "Agregue una tienda válida").not().isEmpty().isNumeric(),
    check("fkCategorie", "Agregue una categoria válida").not().isEmpty(),

    check("style", "Agregue un estilo imagen válido").isIn(["sexy", "casual", "formal"]),

    check("material", "Agregue un material imagen válido").isIn([
      "algodon",
      "polyester",
      "algodonpolyester",
      "ecologico",
    ]),
  ],

  async (req, res) => {
    const {
      title,
      price,
      currency,
      daysToDelivery,
      numStars,
      brand,
      pageCategorie,
      fkModel,
      fkCategorie,
      size_array,
      tag_array,
      fkStore,
      style,
      material,
    } = req.body;

    var connection = mysql.createPool(config.get("db"));

    const errors = validationResult(req);

    let errorImg = [];

    if (!Array.isArray(req.files) || req.files.length < 2 || req.files[0].buffer == undefined) {
      let aux = {
        msg: "Agregue unas imagenes válidas",
        param: "photos",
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
    const { id } = req.user;

    const resuldesac = await startTransction(connection);

    const resultValidStore = await validStore({ StoreId: fkStore, fkSeller: id }, connection);

    if (resuldesac.err || !resultValidStore)
      return res.status(400).json({ error: true, msg: "No se puede registrar tienda no valida" });
    const resultSaveImg = await setImg.saveImgMulter(req.files[0].buffer, "product", "product");

    if (resultSaveImg.err) {
      return res.status(400).json({ error: true, msg: "No se puede registrar" });
    }

    //preparar objeto a guardar
    const product = {
      title,
      price,
      currency,
      daysToDelivery,
      numStars,
      brand,
      fkModel,
      pageCategorie,
      fkCategorie,
      fkSeller: id,
      fkStore,
      style,
      material,
      ...resultSaveImg,
    };

    new Promise(function (resolve, reject) {
      connection.query("INSERT INTO PRODUCT SET ?", product, function (err, results, fields) {
        if (err) {
          reject(err);
        } else {
          resolve(results);
        }
      });
    })

      //Save product
      .then(async (results) => {
        const { insertId } = results;

        endTransction(connection);
        const sz_array = JSON.parse(size_array);
        const tg_array = JSON.parse(tag_array);

        saveSizeProductDB(sz_array, insertId, connection);

        saveTagProductDB(tg_array, insertId, connection);

        saveProductImgArrayDB(req.files.slice(1), insertId, connection);

        return res.status(200).json({});
      })

      //Catch error saveProduct
      .catch(async (err) => {
        rollbackTransction(connection);
        endTransction(connection);

        setImg.removeImg(resultSaveImg.nameFile);

        console.log(err);
        return res.status(400).json({ error: true, msg: "No se puede registrar" });
      });
  }
);

module.exports = router;
