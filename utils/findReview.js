var os = require("os");

function findReview(productId, connection, offset) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT REVIEW.ReviewId AS id, USERCLIENT.firstname AS username, REVIEW.numStars, REVIEW.dateReview AS date, REVIEW.color, REVIEW.size, REVIEW.reviewText AS review, REVIEW.trueSize, REVIEW.waist, REVIEW.bust, REVIEW.hips, REVIEW.weight, REVIEW.height, REVIEW.uofl, REVIEW.uofm, REVIEW.helpful, REVIEW.ReviewId FROM REVIEW INNER JOIN USERCLIENT ON USERCLIENT.email = REVIEW.fkUser WHERE fkProduct = "${productId}" LIMIT ${
        offset * 3
      }, ${(offset + 1) * 3}`,
      function (err, results, fields) {
        if (err) {
          console.log(err);
          reject({ err: true, ...err, results: [] });
        } else {
          resolve({ err: false, results: results });
        }
      }
    );
  });
}

async function findReview_Img(ReviewId, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(`SELECT nameFile FROM REVIEW_IMG WHERE fkReview = "${ReviewId}"`, function (err, results, fields) {
      if (err) {
        console.log(err);
        reject({ err: true, ...err, results: [] });
      } else {
        resolve({ err: false, results: results });
      }
    });
  });
}

function countReviews(productId, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(`SELECT COUNT (*) FROM REVIEW WHERE fkProduct = "${productId}"`, function (err, results, fields) {
      if (err) {
        console.log(err);
        reject({ err: true, ...err, results: 0 });
      } else {
        resolve({ err: false, results: results[0]["COUNT (*)"] });
      }
    });
  });
}

async function findReview_Array(productId, connection, req, offset = 0) {
  const nameHost = req.headers.host;
  const nameProtocol = req.protocol;

  const resultFindReview = await findReview(productId, connection, offset);

  const { results } = resultFindReview;
  var ans = [];

  let ansReview = [];

  ansReview = await Promise.all(
    results.map(async (review) => {
      const resultFindReview_Img = await findReview_Img(review.ReviewId, connection);
      resultFindReview_Img.results.map((reviewImg) => {
        ans.push(nameProtocol + "://" + nameHost + reviewImg.nameFile);
      });

      const res = {
        ...review,
        imgArray: [...ans],
      };

      ans = [];
      return res;
    })
  );

  return ansReview;
}

module.exports = { findReview, findReview_Array, countReviews };
