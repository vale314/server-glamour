// `ModelId AS id, nameFile, height, waist, bust, hips FROM MODEL WHERE ModelId="${kdModel} LIMIT 1`,
function findModel(fkModel, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT MODEL.ModelId AS id, MODEL.nameFile, MODEL.height, MODEL.waist, MODEL.bust, MODEL.hips, SIZE.nameSize AS size FROM MODEL INNER JOIN SIZE ON MODEL.fkSize = SIZE.SizeId WHERE MODEL.ModelId = "${fkModel}"`,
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

async function findModel_Json(fkModel, connection, req) {
  const nameHost = req.headers.host;
  const nameProtocol = req.protocol;

  const { results } = await findModel(fkModel, connection);

  var res = {};
  if (results.length > 0) {
    const { nameFile } = results[0];

    res = {
      image: nameProtocol + "://" + nameHost + nameFile,
      ...results[0],
    };
  }

  return res;
}

module.exports = { findModel, findModel_Json };
