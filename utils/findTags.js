// `ModelId AS id, nameFile, height, waist, bust, hips FROM MODEL WHERE ModelId="${kdModel} LIMIT 1`,
function findTags_Product(fkProduct, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT TAG.nameTag FROM PRODUCT_TAG INNER JOIN TAG ON PRODUCT_TAG.fkTag = TAG.TagId WHERE PRODUCT_TAG.fkProduct = ${fkProduct}`,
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

async function findTags_ProductArray(ProductId, connection) {
  const { results } = await findTags_Product(ProductId, connection);

  const newArray = [];
  results.map((tag) => {
    newArray.push(tag.nameTag);
  });

  return newArray.length > 0 ? newArray : -1;
}

module.exports = { findTags_Product, findTags_ProductArray };
