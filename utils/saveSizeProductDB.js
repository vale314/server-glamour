const { endTransction } = require("./setAutocommit");

function query(product_size, connection) {
  connection.query(
    "INSERT INTO PRODUCT_SIZE SET ?",
    product_size,
    function (err, results, fields) {
      if (err) {
        console.log(err);
        return err;
      } else {
        return results;
      }
    }
  );
}

function saveSizeProductDB(size_array, fkProduct, connection) {
  size_array.map((fkSize) => {
    query({ fkSize, fkProduct }, connection);
  });
}

module.exports = saveSizeProductDB;
