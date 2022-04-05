function query(
  { CategorieId = "", nameCategorie = "", pageCategorie = "" },
  connection
) {
  return new Promise(function (resolve, reject) {
    connection.query(
      `SELECT * FROM CATEGORIE WHERE CategorieId="${CategorieId}" or (nameCategorie="${nameCategorie}" AND pageCategorie="${pageCategorie}") LIMIT 1`,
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

async function findCategorie(
  { nameCategorie, pageCategorie, CategorieId },
  connection
) {
  const { results } = await query(
    { nameCategorie, pageCategorie, CategorieId },
    connection
  );

  return results.length > 0 ? results[0] : -1;
}

module.exports = findCategorie;
