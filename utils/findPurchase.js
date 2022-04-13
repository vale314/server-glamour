function isPurchase(filters, connection) {
  const { idProduct, userId } = filters;
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT * FROM PURCHASE WHERE fkProduct = "${idProduct}" AND fkUser = "${userId}" LIMIT 1`,
      function (err, results, fields) {
        if (err) {
          console.log(err);
          reject({ err: true, ...err, results: false });
        } else {
          resolve({ err: false, results: results.length > 0 ? true : false });
        }
      }
    );
  });
}

module.exports = { isPurchase };
