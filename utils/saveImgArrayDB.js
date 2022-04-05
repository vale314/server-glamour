const saveImg = require("./saveImg");

function queryProductImgArray(product, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      "INSERT INTO PRODUCT_IMG_ARRAY SET ?",
      product,
      function (err, results, fields) {
        if (err) {
          reject(err);
        } else {
          resolve({ err: false, ...results });
        }
      }
    );
  });
}

function queryImgArray(product, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      "INSERT INTO IMG_ARRAY SET ?",
      product,
      function (err, results, fields) {
        if (err) {
          reject({ err: true, err });
        } else {
          resolve({ err: false, ...results });
        }
      }
    );
  });
}

function saveProductImgArrayDB(img_array, fkProduct, connection) {
  img_array.map(async (file) => {
    //save main img
    const resultSaveImg = await saveImg(
      file,
      `product-array/product-${fkProduct}`,
      "product"
    );

    if (resultSaveImg.err) {
      console.log(resultSaveImg);
      return true;
    }

    const resultQueryImg = await queryImgArray(resultSaveImg, connection);

    const { insertId } = resultQueryImg;

    await queryProductImgArray(
      { fkProduct, fkImg_Array: insertId },
      connection
    );

    return false;
  });
}

module.exports = saveProductImgArrayDB;
