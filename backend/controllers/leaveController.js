const mockData = require("../data/mockData");
const { getUserRole } = require("../utils/authUtils");
const {
  calculateLeaveDays,
  hasOverlap,
  isValidDateRange,
} = require("../utils/dateUtils");

async function applyLeave(req, res) {
  const { startDate, endDate } = req.body;
  const employeeId = req.user.id;

  if (!startDate || !endDate) {
    return res
      .status(400)
      .json({ error: "startDate and endDate are required" });
  }

  if (!isValidDateRange(startDate, endDate)) {
    return res
      .status(400)
      .json({ error: "Invalid date range (past date or end < start)" });
  }

  if (hasOverlap(employeeId, startDate, endDate, mockData)) {
    return res.status(400).json({
      error: "Leave request overlaps with an existing leave",
    });
  }

  const days = calculateLeaveDays(startDate, endDate);
  const balance = mockData.leaveBalances[employeeId] || 0;

  const newRequest = {
    id: mockData.nextId++,
    employeeId,
    startDate,
    endDate,
    days,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  mockData.leaveRequests.push(newRequest);
  res.status(201).json(newRequest);
}

async function getPendingRequests(req, res) {
  const userId = req.user.id;
  const role = getUserRole(userId, mockData);
  if (role !== "Manager") {
    return res
      .status(403)
      .json({ error: "Only managers can view pending requests" });
  }

  const pending = mockData.leaveRequests.filter(
    (req) => req.status === "pending"
  );
  res.json(pending);
}

async function approveLeave(req, res, isApproved) {
  const { id } = req.params;
  const managerId = req.user.id;
  const requestId = parseInt(id);

  const role = getUserRole(managerId, mockData);
  if (role !== "Manager") {
    return res
      .status(403)
      .json({ error: "Only managers can approve/reject requests" });
  }

  const request = mockData.leaveRequests.find((r) => r.id === requestId);
  if (!request) {
    return res.status(404).json({ error: "Leave request not found" });
  }

  if (request.status !== "pending") {
    return res.status(400).json({ error: "Request is not pending" });
  }

  if (isApproved) {
    const balance = mockData.leaveBalances[request.employeeId] || 0;
    if (balance < request.days) {
      return res.status(400).json({ error: "Insufficient leave balance" });
    }
    mockData.leaveBalances[request.employeeId] = balance - request.days;
  }

  request.status = isApproved ? "approved" : "rejected";
  request.reviewedAt = new Date().toISOString();
  request.reviewerId = managerId;

  res.json(request);
}

async function getMyLeaveRequests(req, res) {
  const employeeId = req.user.id;
  const myRequests = mockData.leaveRequests.filter(
    (req) => req.employeeId === employeeId
  );
  res.json(myRequests);
}

module.exports = {
  applyLeave,
  getPendingRequests,
  approveLeave,
  getMyLeaveRequests,
};
