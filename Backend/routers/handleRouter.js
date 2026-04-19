const express = require("express");
const uploadfile = require("../middlewares/s3bucket");
const multer = require("multer");

const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

router.post("/upload/file", upload.single("image"), async (req, res) => {
  console.log("Uploaded file:", req.file);
  if (!req.file) return res.status(400).send("No file received");

  let url = await uploadfile(req);
  res.status(200).send({ url: url });
});

module.exports = router;
