const express = require("express");
const router = express();
const multer = require("multer");
const upload = multer();
const fs = require("fs");
const { body, validationResult, checkSchema } = require("express-validator");

router.post(
  "/post_image",
  upload.array("photos", 2),
  [body("title", "Agregue un título válido").not().isEmpty()],
  (req, res) => {
    const errors = validationResult(req);

    let errorImg = [];

    if (Array.isArray(req.files) && req.files.length < 2) {
      let aux = {
        msg: "Agregue unas imagenes válidas",
        param: "photos",
        location: "body",
      };
      errorImg.push(aux);
    }

    if (!errors.isEmpty() || errorImg.length > 0) {
      return res.status(400).json({
        error: true,
        msg: "Campos Invalidos",
        errors: [...errors.array(), ...errorImg],
      });
    }

    // console.log("Headers: ", req.headers);
    fs.writeFileSync("./public/uploaded_image.jpg", req.files[0].buffer);
    fs.writeFileSync("./public/uploaded_image1.jpg", req.files[1].buffer);
    res.status(200).send("ok");
  }
);

module.exports = router;
