const QRSession = require("../models/QRSession");
const generateQRToken = require("../utils/generateQRToken");

exports.createQR = async (req, res) => {
  if (req.user.role !== "faculty") {
    return res.status(403).json({ message: "Access denied" });
  }

  const token = generateQRToken();
  const expiresAt = new Date(
    Date.now() + Number(process.env.QR_EXPIRES_SECONDS) * 1000
  );

  await QRSession.create({
    token,
    faculty: req.user.id,
    expiresAt
  });

  res.json({ token, expiresAt });
};
