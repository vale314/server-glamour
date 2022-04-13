// `ModelId AS id, nameFile, height, waist, bust, hips FROM MODEL WHERE ModelId="${kdModel} LIMIT 1`,
function findSizes_Product(fkProduct, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT SIZE.nameSize FROM PRODUCT_SIZE INNER JOIN SIZE ON PRODUCT_SIZE.fkSize = SIZE.SizeId WHERE PRODUCT_SIZE.fkProduct = ${fkProduct}`,
      function (err, results, fields) {
        if (err) {
          console.log(err);
          reject({ err: true, ...err, results: [] });
        } else {
          resolve({ err: false, results });
        }
      }
    );
  });
}

function returnIdSize(nameSize, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT * FROM SIZE WHERE nameSize = "${nameSize}" LIMIT 1`,
      function (err, results, fields) {
        if (err) {
          console.log(err);
          reject({ err: true, ...err, results: [] });
        } else {
          resolve({ err: false, results: results[0] });
        }
      }
    );
  });
}

async function findSizes_ProductArray(ProductId, connection) {
  const { results } = await findSizes_Product(ProductId, connection);

  const newArray = [];
  results.map((size) => {
    newArray.push(size.nameSize);
  });

  return newArray.length > 0 ? newArray : -1;
}

module.exports = { findSizes_Product, findSizes_ProductArray, returnIdSize };
