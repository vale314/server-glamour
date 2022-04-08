const findCategorie = require("./findCategorie");
const findStore = require("./findStore");

function addFilters(params, textQuery) {
  var newQuery = "";

  const { queryStyle, queryMaterial } = params;
  if (queryStyle != "all")
    newQuery = newQuery.concat(` AND style="${queryStyle}" `);
  if (queryMaterial != "all")
    newQuery = newQuery.concat(` AND material="${queryMaterial}" `);

  textQuery = textQuery.concat(newQuery);
  return textQuery;
}

function addOffset(textQuery, offset) {
  let aux = "";

  aux = `${textQuery} LIMIT ${offset * 8}, ${(offset + 1) * 8 - 1}`;
  return aux;
}

async function store(query, connection) {
  let resultStore = await findStore({ queryStore: query }, connection);

  if (resultStore < 0)
    return res.json({
      error: false,
      msg: "No hay productos relacionados",
      result: [],
    });

  const { StoreId } = resultStore;

  textQuery = `WHERE fkStore="${StoreId}"`;

  return textQuery;
}

async function categorie(query, pageCategorie, connection) {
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

  return textQuery;
}

async function generateQuery(
  { store, query, pageCategorie, queryStyle, queryMaterial, offset },
  connection
) {
  let textQuery = "";

  if (store == 1) {
    textQuery = await store(query, connection);
  } else {
    textQuery = await categorie(query, pageCategorie, connection);
  }

  console.log(textQuery);

  textQuery = `${textQuery} AND style="${queryStyle}" AND material="${queryMaterial}" LIMIT ${
    offset * 10
  }, ${(offset + 1) * 10}`;

  return textQuery;
}

module.exports = { generateQuery, addFilters, addOffset };
