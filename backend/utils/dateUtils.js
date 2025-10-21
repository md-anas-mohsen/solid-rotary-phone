function parseDate(str) {
  const date = new Date(str);
  if (isNaN(date.getTime())) return null;

  return new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
}

function isValidDateRange(startDateStr, endDateStr) {
  const now = new Date();
  now.setUTCHours(0, 0, 0, 0);

  const start = parseDate(startDateStr);
  const end = parseDate(endDateStr);

  if (!start || !end) return false;
  if (start > end) return false;
  if (start < now) return false;

  return true;
}

function calculateLeaveDays(startDateStr, endDateStr) {
  const start = parseDate(startDateStr);
  const end = parseDate(endDateStr);
  const diffTime = end - start;
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  return Math.floor(diffDays) + 1;
}

function hasOverlap(employeeId, startDateStr, endDateStr, mockData) {
  const newStart = parseDate(startDateStr);
  const newEnd = parseDate(endDateStr);

  const existingLeaves = mockData.leaveRequests.filter(
    (req) => req.employeeId === employeeId && req.status !== "rejected"
  );

  for (const leave of existingLeaves) {
    const existingStart = parseDate(leave.startDate);
    const existingEnd = parseDate(leave.endDate);

    if (newStart <= existingEnd && newEnd >= existingStart) {
      return true;
    }
  }
  return false;
}

module.exports = {
  parseDate,
  isValidDateRange,
  calculateLeaveDays,
  hasOverlap,
};
