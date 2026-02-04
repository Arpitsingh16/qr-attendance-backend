const QRSession = require("../models/QRSession");
const Attendance = require("../models/Attendance");

exports.markAttendance = async (req, res) => {
  const { token } = req.body;

  const session = await QRSession.findOne({ token });
  if (!session || session.expiresAt < new Date()) {
    return res.status(400).json({ message: "QR expired or invalid" });
  }

  await Attendance.create({
    student: req.user.id,
    faculty: session.faculty
  });

  res.json({ message: "Attendance marked successfully" });
};
