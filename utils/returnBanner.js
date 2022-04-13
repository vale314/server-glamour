const findCategorie = require("./findCategorie");

// `ModelId AS id, nameFile, height, waist, bust, hips FROM MODEL WHERE ModelId="${kdModel} LIMIT 1`,
function returnBanner(banner, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT queryText AS codeBanner, nameFile FROM BANNER WHERE pageBanner = "${banner.pageBanner}" AND componentBanner = "banner-3"`,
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

async function returnBanner_Json(CategorieId, connection, req) {
  const nameHost = req.headers.host;
  const nameProtocol = req.protocol;

  const { nameCategorie, pageCategorie } = await findCategorie({ CategorieId }, connection);

  const { results } = await returnBanner({ componentBanner: nameCategorie, pageBanner: pageCategorie }, connection);

  var res = {};
  if (results.length > 0) {
    const { nameFile } = results[0];

    res = {
      srcImg: nameProtocol + "://" + nameHost + nameFile,
      ...results[0],
    };
  }

  return res;
}

module.exports = { returnBanner, returnBanner_Json };
