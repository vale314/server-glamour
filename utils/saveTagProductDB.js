function query(product_tag, connection) {
  connection.query(
    "INSERT INTO PRODUCT_TAG SET ?",
    product_tag,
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

function saveTagProductDB(tag_array, fkProduct, connection) {
  tag_array.map((fktag) => {
    query({ fktag, fkProduct }, connection);
  });
}

module.exports = saveTagProductDB;
