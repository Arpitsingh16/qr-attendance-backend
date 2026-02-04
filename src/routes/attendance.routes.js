const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const attendanceController = require("../controllers/attendance.controller");

router.post("/mark", auth, attendanceController.markAttendance);

module.exports = router;
