function findProduct(productId, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(`SELECT * FROM PRODUCT WHERE ProductId = "${productId}" LIMIT 1`, function (err, results, fields) {
      if (err) {
        console.log(err);
        reject({ err: true, ...err, results: [] });
      } else {
        resolve({ err: false, results: results.length > 0 ? results[0] : {} });
      }
    });
  });
}

module.exports = { findProduct };
