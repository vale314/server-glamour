// `ModelId AS id, nameFile, height, waist, bust, hips FROM MODEL WHERE ModelId="${kdModel} LIMIT 1`,
function findSeller(fkSeller, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT phone FROM SELLERCLIENT WHERE email = "${fkSeller}"`,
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

async function findSeller_Json(fkSeller, connection) {
  const { results } = await findSeller(fkSeller, connection);

  return results.length > 0 ? results[0] : {};
}

module.exports = { findSeller, findSeller_Json };
