const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");
const uniqueFilename = require("unique-filename");
const fs = require("fs");
const path = require("path");
const { check, validationResult } = require("express-validator");
const findStore = require("../utils/findStore");
const findCategorie = require("../utils/findCategorie");
const generateQuery = require("../utils/generateQuery");

const connection = mysql.createPool(config.get("db"));

router.get("", async (req, res) => {
  const {
    offset,
    store,
    query,
    queryOrder,
    pageCategorie,
    queryStyle,
    queryMaterial,
  } = req.query;

  let textQuery = "";

  if (store == 1) {
    let resultStore = await findStore({ queryStore: query }, connection);

    if (resultStore < 0)
      return res.json({
        error: false,
        msg: "No hay productos relacionados",
        result: [],
      });

    const { StoreId } = resultStore;

    textQuery = `WHERE fkStore="${StoreId}"`;
  } else if (query && pageCategorie) {
    let resultCategorie = await findCategorie(
      {
        nameCategorie: query,
        pageCategorie: pageCategorie,
      },
      connection
    );

    if (Object.keys(resultCategorie).length === 0)
      return res.json({
        error: false,
        msg: "No hay productos relacionados en la categoria",
        result: [],
      });

    const { CategorieId } = resultCategorie;

    textQuery = `WHERE fkCategorie="${CategorieId}"`;
  } else if (query) {
    textQuery = `WHERE title LIKE "%${query}%"`;
  }

  textQuery = generateQuery.addFilters(
    { queryStyle, queryMaterial },
    textQuery
  );

  textQuery = generateQuery.addOffset(textQuery, parseInt(offset));

  // console.log(textQuery);

  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT ProductId AS id, nameFile, price, fkStore AS idStore FROM PRODUCT ${textQuery}`,
      function (err, results, fields) {
        if (err) {
          console.log(err);
          reject(err);
        } else {
          // console.log(
          //   `SELECT ProductId AS id, nameFile, price, fkStore AS idStore FROM PRODUCT ${textQuery}`
          // );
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

module.exports = router;
