const express = require("express");
const router = express();

const config = require("config");
const mysql = require("mysql2");

const findStore = require("../utils/findStore");
const findCategorie = require("../utils/findCategorie");
const generateQuery = require("../utils/generateQuery");

const connection = mysql.createPool(config.get("db"));

router.get("", async (req, res) => {
  const { offset, store, query, queryOrder, pageCategorie, queryStyle, queryMaterial, fkCategorie } = req.query;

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

    textQuery = `WHERE fkStore="${StoreId}" AND activeItem="1"`;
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

    textQuery = `WHERE fkCategorie="${CategorieId}" AND activeItem="1"`;
  } else if (pageCategorie) {
    textQuery = `WHERE pageCategorie ="${pageCategorie}" AND activeItem="1"`;
  } else if (fkCategorie) {
    textQuery = `WHERE fkCategorie="${fkCategorie}" AND activeItem="1"`;
  } else if (query) {
    textQuery = `WHERE (title LIKE "%${query}%" OR brand LIKE "%${query}%") AND activeItem="1"`;
  } else {
    textQuery = `WHERE activeItem="1"`;
  }

  textQuery = generateQuery.addFilters(
    { queryStyle: queryStyle ? queryStyle : "all", queryMaterial: queryMaterial ? queryMaterial : "all" },
    textQuery
  );

  textQuery = generateQuery.addOffset(textQuery, parseInt(offset ? offset : 0));

  // console.log(textQuery);

  new Promise(function (resolve, reject) {
    connection.query(
      `SELECT ProductId AS id, nameFile, price, fkStore AS idStore FROM PRODUCT ${textQuery}`,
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
    .then(async (result) => {
      const nameHost = req.headers.host;
      const nameProtocol = req.protocol;

      ansSearch = await Promise.all(
        result.map((ans) => {
          const res = {
            ...ans,
            img: nameProtocol + "://" + nameHost + ans.nameFile,
          };

          return res;
        })
      );

      return res.json({
        error: false,
        result: ansSearch,
      });
    })
    .catch((err) => {
      if (err) {
        return res.json({ error: true, msg: "Error al traer los datos" });
      }
    });
});

module.exports = router;
