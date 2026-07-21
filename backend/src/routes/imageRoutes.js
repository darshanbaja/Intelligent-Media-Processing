const express = require("express");
const router = express.Router();

const { getImageStatus } = require("../controllers/imageController");

router.get("/status/:imageId", getImageStatus);

module.exports = router;