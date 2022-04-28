function query({ StoreId = "", queryStore = "" }, connection) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT * FROM STORE WHERE StoreId="${StoreId}" OR queryStore LIKE "%${queryStore}%" OR title LIKE "%${queryStore}%" LIMIT 1`,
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

async function findStore({ queryStore, StoreId }, connection) {
  const { results } = await query({ queryStore, StoreId }, connection);

  return results.length > 0 ? results[0] : -1;
}

module.exports = findStore;
