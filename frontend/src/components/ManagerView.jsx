// src/components/ManagerView.js
import { useState, useEffect } from "react";
import {
  getPendingRequests,
  approveRequest,
  rejectRequest,
} from "../services/api";

export default function ManagerView({ userId }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadRequests = async () => {
    try {
      const data = await getPendingRequests(userId);
      setRequests(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, [userId]);

  const handleApprove = async (id) => {
    try {
      await approveRequest(userId, id);
      loadRequests(); // refresh
    } catch (err) {
      alert(`Approve failed: ${err.message}`);
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectRequest(userId, id);
      loadRequests(); // refresh
    } catch (err) {
      alert(`Reject failed: ${err.message}`);
    }
  };

  if (loading) return <p>Loading pending requests...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <h3>Pending Leave Requests</h3>
      {requests.length === 0 ? (
        <p className="text-muted">No pending requests.</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Start</th>
              <th>End</th>
              <th>Days</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id}>
                <td>{req.employeeId}</td>
                <td>{req.startDate}</td>
                <td>{req.endDate}</td>
                <td>{req.days}</td>
                <td>
                  <button
                    className="btn btn-sm btn-success me-2"
                    onClick={() => handleApprove(req.id)}
                  >
                    Approve
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleReject(req.id)}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
