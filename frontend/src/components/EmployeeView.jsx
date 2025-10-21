// src/components/EmployeeView.js
import { useState, useEffect } from "react";
import { applyLeave, getMyLeaveRequests } from "../services/api";

export default function EmployeeView({ userId }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [message, setMessage] = useState("");
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load employee's own requests
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const data = await getMyLeaveRequests(userId);
        setRequests(data);
      } catch (err) {
        console.error("Failed to load requests:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const newReq = await applyLeave(userId, { startDate, endDate });
      setRequests((prev) => [newReq, ...prev]); // optimistic update
      setMessage("✅ Leave request submitted!");
      setStartDate("");
      setEndDate("");
    } catch (err) {
      setMessage(`❌ ${err.message}`);
    }
  };

  const statusBadge = (status) => {
    const classes = {
      pending: "bg-warning text-dark",
      approved: "bg-success",
      rejected: "bg-danger",
    };
    return (
      <span className={`badge ${classes[status] || "bg-secondary"}`}>
        {status}
      </span>
    );
  };

  return (
    <div>
      <div className="card p-4 mb-4">
        <h4>Apply for Leave</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Start Date</label>
            <input
              type="date"
              className="form-control"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">End Date</label>
            <input
              type="date"
              className="form-control"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Submit Request
          </button>
        </form>
        {message && (
          <div
            className={`mt-3 alert ${
              message.startsWith("✅") ? "alert-success" : "alert-danger"
            }`}
          >
            {message}
          </div>
        )}
      </div>

      <div>
        <h4>My Leave Requests</h4>
        {loading ? (
          <p>Loading...</p>
        ) : requests.length === 0 ? (
          <p className="text-muted">No leave requests yet.</p>
        ) : (
          <table className="table table-sm">
            <thead>
              <tr>
                <th>Start</th>
                <th>End</th>
                <th>Days</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id}>
                  <td>{req.startDate}</td>
                  <td>{req.endDate}</td>
                  <td>{req.days}</td>
                  <td>{statusBadge(req.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
