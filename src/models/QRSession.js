const mongoose = require("mongoose");

const QRSessionSchema = new mongoose.Schema({
  token: { type: String, required: true },
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  expiresAt: { type: Date, required: true }
});

module.exports = mongoose.model("QRSession", QRSessionSchema);
