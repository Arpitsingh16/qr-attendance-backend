const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const qrController = require("../controllers/qr.controller");

router.post("/generate", auth, qrController.createQR);

module.exports = router;
