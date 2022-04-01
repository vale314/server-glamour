function desactivateCommit(connection) {
  return new Promise(function (resolve, reject) {
    connection.query("SET autocommit=0", function (err, results, fields) {
      if (err) {
        reject({ err: true, ...err });
      } else {
        resolve({ err: false, ...results });
      }
    });
  });
}

function activateCommit(connection) {
  return new Promise(function (resolve, reject) {
    connection.query("SET autocommit=1", function (err, results, fields) {
      if (err) {
        reject({ err: true, ...err });
      } else {
        resolve();
      }
    });
  });
}

function startTransction(connection) {
  return new Promise(function (resolve, reject) {
    connection.query("START TRANSACTION;", function (err, results, fields) {
      if (err) {
        reject({ err: true, ...err });
      } else {
        resolve({ err: false, ...results });
      }
    });
  });
}

function endTransction(connection) {
  return new Promise(function (resolve, reject) {
    connection.query("COMMIT;", function (err, results, fields) {
      if (err) {
        reject({ err: true, ...err });
      } else {
        resolve();
      }
    });
  });
}

function rollbackTransction(connection) {
  return new Promise(function (resolve, reject) {
    connection.query("ROLLBACK;", function (err, results, fields) {
      if (err) {
        reject({ err: true, ...err });
      } else {
        resolve(results);
      }
    });
  });
}

module.exports = {
  desactivateCommit: desactivateCommit,
  activateCommit: activateCommit,
  startTransction: startTransction,
  endTransction: endTransction,
  rollbackTransction: rollbackTransction,
};
