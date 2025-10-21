// src/services/api.js
const API_BASE = "http://localhost:3001/leave";

export const applyLeave = async (userId, { startDate, endDate }) => {
  const res = await fetch(`${API_BASE}/apply`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-User-Id": userId,
    },
    body: JSON.stringify({ startDate, endDate }),
  });
  if (!res.ok) throw new Error((await res.json()).error || "Failed to apply");
  return res.json();
};

export const getPendingRequests = async (userId) => {
  const res = await fetch(`${API_BASE}/pending`, {
    headers: { "X-User-Id": userId },
  });
  if (!res.ok)
    throw new Error((await res.json()).error || "Failed to fetch pending");
  return res.json();
};

export const approveRequest = async (userId, id) => {
  const res = await fetch(`${API_BASE}/approve/${id}`, {
    method: "POST",
    headers: { "X-User-Id": userId },
  });
  if (!res.ok) throw new Error((await res.json()).error || "Failed to approve");
  return res.json();
};

export const rejectRequest = async (userId, id) => {
  const res = await fetch(`${API_BASE}/reject/${id}`, {
    method: "POST",
    headers: { "X-User-Id": userId },
  });
  if (!res.ok) throw new Error((await res.json()).error || "Failed to reject");
  return res.json();
};

export const getMyLeaveRequests = async (userId) => {
  const res = await fetch(`${API_BASE}/my-requests`, {
    headers: { "X-User-Id": userId },
  });
  if (!res.ok)
    throw new Error(
      (await res.json()).error || "Failed to fetch your requests"
    );
  return res.json();
};
