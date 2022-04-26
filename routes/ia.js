const express = require("express");
const router = express();

const setImg = require("../utils/setImg");

const multer = require("multer");
const upload = multer();

const { spawn } = require("child_process");

const tf = require("@tensorflow/tfjs");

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

  const processd = spawn("python3", ["./ia/index.py", "file"]);

  let data = "";

  processd.stdout.on("data", function (dataAux) {
    data += dataAux.toString();
    // res.send(data.toString());
  });

  processd.stdout.on("close", function (code) {
    console.log(data);
    // res.send(data.toString());
    return res.status(200).json({});
  });
});

module.exports = router;
