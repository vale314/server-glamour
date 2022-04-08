const uniqueFilename = require("unique-filename");
const fs = require("fs");
const path = require("path");

function saveImg(file, dirFolderName, nameConcat, ext = ".jpg") {
  var dir = `./public/img/${dirFolderName}`;

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  var path1 = path.dirname(__dirname);
  var pathDir = `/public/img/${dirFolderName}`;
  var nameFile = uniqueFilename(pathDir, nameConcat) + ext;

  var data = file.replace(/^data:image\/\w+;base64,/, "");

  var buf = Buffer.from(data, "base64");

  return new Promise(function (resolve, reject) {
    fs.writeFile(path1 + nameFile, buf, "binary", function (err) {
      if (err) {
        console.log(`Error File ( ${nameConcat} ) Add:  ${err}`);

        reject({ err: true, ...err });
      }

      resolve({ nameFile, pathDir });
    });
  });
}

function saveImgMulter(file, dirFolderName, nameConcat, ext = ".jpg") {
  var dir = `./public/img/${dirFolderName}`;

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  var path1 = path.dirname(__dirname);
  var pathDir = `/public/img/${dirFolderName}`;
  var nameFile = uniqueFilename(pathDir, nameConcat) + ext;

  return new Promise(function (resolve, reject) {
    fs.writeFile(path1 + nameFile, file, "binary", function (err) {
      if (err) {
        console.log(`Error File ( ${nameConcat} ) Add:  ${err}`);

        reject({ err: true, ...err });
      }

      resolve({ nameFile, pathDir });
    });
  });
}

function removeImg(file) {
  var dir = `.${file}`;

  new Promise(function (resolve, reject) {
    fs.unlink(dir, (err) => {
      if (err) {
        console.error(err);
        reject({ err: true, ...err });
      }

      resolve({ err: false });
    });
  });
}

module.exports = { saveImg, saveImgMulter, removeImg };
