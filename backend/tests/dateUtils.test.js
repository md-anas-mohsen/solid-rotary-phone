const { isValidDateRange, hasOverlap } = require("../utils/dateUtils");

const TODAY = new Date();
TODAY.setUTCHours(0, 0, 0, 0);
const TODAY_STR = TODAY.toISOString().split("T")[0];

describe("Leave Validation Utils", () => {
  describe("isValidDateRange", () => {
    test("returns true for valid future date range", () => {
      const future1 = new Date(TODAY);
      future1.setDate(TODAY.getDate() + 5);
      const future2 = new Date(future1);
      future2.setDate(future1.getDate() + 2);

      expect(
        isValidDateRange(
          future1.toISOString().split("T")[0],
          future2.toISOString().split("T")[0]
        )
      ).toBe(true);
    });

    test("returns false for past start date", () => {
      const past = new Date(TODAY);
      past.setDate(TODAY.getDate() - 1);
      expect(
        isValidDateRange(past.toISOString().split("T")[0], TODAY_STR)
      ).toBe(false);
    });

    test("returns false when end date < start date", () => {
      const start = new Date(TODAY);
      start.setDate(TODAY.getDate() + 5);
      const end = new Date(TODAY);
      end.setDate(TODAY.getDate() + 2);
      expect(
        isValidDateRange(
          start.toISOString().split("T")[0],
          end.toISOString().split("T")[0]
        )
      ).toBe(false);
    });

    test("returns false for invalid date string", () => {
      expect(isValidDateRange("2025-99-99", "2025-10-30")).toBe(false);
    });
  });

  describe("hasOverlap", () => {
    const approvedLeaves = [
      {
        employeeId: "emp1",
        startDate: "2025-11-10",
        endDate: "2025-11-14",
        status: "approved",
      },
    ];

    test("returns true when new request overlaps approved leave", () => {
      expect(
        hasOverlap("emp1", "2025-11-12", "2025-11-16", {
          leaveRequests: approvedLeaves,
        })
      ).toBe(true);
    });

    test("returns false when no overlap", () => {
      expect(
        hasOverlap("emp1", "2025-11-15", "2025-11-20", {
          leaveRequests: approvedLeaves,
        })
      ).toBe(false);
    });

    test("returns false for different employee", () => {
      expect(
        hasOverlap("emp2", "2025-11-12", "2025-11-16", {
          leaveRequests: approvedLeaves,
        })
      ).toBe(false);
    });
  });
});
