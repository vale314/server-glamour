function query({ StoreId = "", fkSeller = "" }, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT * FROM STORE WHERE StoreId="${StoreId}" AND fkSeller="${fkSeller}" LIMIT 1`,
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

async function validStore({ StoreId, fkSeller }, connection) {
  const { results } = await query({ StoreId, fkSeller }, connection);

  return results.length > 0 ? true : false;
}

module.exports = validStore;
