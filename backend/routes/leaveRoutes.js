const express = require("express");
const {
  applyLeave,
  getPendingRequests,
  approveLeave,
  rejectLeave,
  getMyLeaveRequests,
} = require("../controllers/leaveController");

const router = express.Router();

router.post("/apply", applyLeave);
router.get("/pending", getPendingRequests);
router.get("/my-requests", getMyLeaveRequests);
router.post("/approve/:id", (req, res) => approveLeave(req, res, true));
router.post("/reject/:id", (req, res) => approveLeave(req, res, false));

module.exports = router;
