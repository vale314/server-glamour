function findBrand(brand, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(`SELECT * FROM BRAND WHERE title = "${brand}" LIMIT 1`, function (err, results, fields) {
      if (err) {
        console.log(err);
        reject({ err: true, ...err, results: [] });
      } else {
        resolve({ err: false, results });
      }
    });
  });
}

module.exports = { findBrand };
