const express = require("express");
const router = express();

const setImg = require("../utils/setImg");

const multer = require("multer");
const upload = multer();

var FormData = require("form-data");
var http = require("http");

router.post("", upload.single("photo"), async (req, res) => {
  let errorImg = [];

  if (req.file == undefined) {
    let aux = {
      msg: "Agregue una imagen válida",
      param: "photo",
      location: "body",
    };
    errorImg.push(aux);
  }

  if (errorImg.length > 0) {
    return res.status(400).json({
      error: true,
      msg: "Campos Invalidos",
      errors: [...errorImg],
    });
  }

  const resultSaveImg = await setImg.saveImgMulter(req.file.buffer, "ia", "ia");

  if (resultSaveImg.err) {
    return res.status(400).json({ error: true, msg: "No se puede registrar" });
  }

  const nameHost = req.headers.host;
  const nameProtocol = req.protocol;

  res.status(200).json({
    errors: false,
    results: nameProtocol + "://" + nameHost + resultSaveImg.nameFile,
  });
});

module.exports = router;
