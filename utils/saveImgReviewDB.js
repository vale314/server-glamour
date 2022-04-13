const setImg = require("./setImg");

function queryImgArray(review, connection) {
  return new Promise(function (resolve, reject) {
    connection.query("INSERT INTO REVIEW_IMG SET ?", review, function (err, results, fields) {
      if (err) {
        reject({ err: true, err });
      } else {
        resolve({ err: false, ...results });
      }
    });
  });
}

function saveImgReview_ArrayDB(img_array, fkReview, connection) {
  img_array.map(async (file) => {
    const resultSaveImg = await setImg.saveImgMulter(file.buffer, `review-img/review-${fkReview}`, "review");

    if (resultSaveImg.err) {
      console.log(resultSaveImg);
      return true;
    }

    const resultQueryImg = await queryImgArray({ ...resultSaveImg, fkReview }, connection);

    if (resultQueryImg.err) {
      console.log(resultQueryImg);
      return true;
    }

    return false;
  });
}

module.exports = saveImgReview_ArrayDB;
