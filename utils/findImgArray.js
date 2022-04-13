// `ModelId AS id, nameFile, height, waist, bust, hips FROM MODEL WHERE ModelId="${kdModel} LIMIT 1`,
function findImgArray(fkProduct, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT IMG_ARRAY.nameFile FROM PRODUCT_IMG_ARRAY INNER JOIN IMG_ARRAY ON PRODUCT_IMG_ARRAY.fkImg_Array = IMG_ARRAY.Img_ArrayId WHERE PRODUCT_IMG_ARRAY.fkProduct = ${fkProduct}`,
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

async function findImgArray_Array(ProductId, connection, req) {
  const nameHost = req.headers.host;
  const nameProtocol = req.protocol;

  const { results } = await findImgArray(ProductId, connection);

  const newArray = [];
  results.map((img) => {
    newArray.push(nameProtocol + "://" + nameHost + img.nameFile);
  });

  return newArray.length > 0 ? newArray : -1;
}

module.exports = { findImgArray, findImgArray_Array };
