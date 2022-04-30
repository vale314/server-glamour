const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");

const authClient = require("../middleware/auth");

const { check, validationResult } = require("express-validator");
const { findProduct } = require("../utils/findProduct");
const { returnIdSize } = require("../utils/findSizes");

const connection = mysql.createPool(config.get("db"));

function isEmpty(obj) {
  return Object.keys(obj).length === 0;
}

router.post(
  "",
  authClient,
  [check("fkProduct", "Agregue un producto válido").not().isEmpty()],
  [check("nameSize", "Agregue un tamaño válido").not().isEmpty()],
  [check("quantity", "Agregue una cantidad válida").not().isEmpty()],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ error: true, msg: "Campos Invalidos", errors: errors.array() });
    }

    const { id } = req.user;
    const { fkProduct, nameSize, quantity } = req.body;

    const resultProduct = await findProduct(fkProduct, connection);
    const resultSizeId = await returnIdSize(nameSize, connection);

    if (resultProduct.err || resultSizeId.err || resultProduct.results < 1 || resultSizeId.results < 1)
      return res.status(400).json({ error: true, msg: "No se puede registrar la compra" });

    if (isEmpty(resultProduct.results))
      return res.status(400).json({ error: true, msg: "No se puede registrar la compra" });

    const { ProductId, fkSeller, price } = resultProduct.results;

    const { SizeId } = resultSizeId.results;

    const purchase = {
      IsFinish: 1,
      fkProduct: ProductId,
      fkUser: id,
      fkSize: SizeId,
      quantity,
      fkSeller: fkSeller,
      price: price,
    };

    new Promise(function (resolve, reject) {
      connection.query("INSERT INTO PURCHASE SET ?", purchase, function (err, results, fields) {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    })
      .then(() => {
        return res.status(200).json({});
      })
      .catch((err) => {
        console.log(err);
        return res.status(400).json({ error: true, msg: "No se puede registrar la compra" });
      });
  }
);

module.exports = router;
