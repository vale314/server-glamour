function query(product) {
  return new Promise(function (resolve, reject) {
    connection.query(
      "INSERT INTO PRODUCT_IMG_ARRAY SET ?",
      product,
      function (err, results, fields) {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      }
    );
  });
}

function saveImgArrayDB(img_array) {
  var poolPromise = [];

  img_array.map((product) => {
    poolPromise.push(product);
  });

  console.log(poolPromise);
}
