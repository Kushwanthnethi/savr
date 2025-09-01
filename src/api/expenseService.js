import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

// Helper to get token
const authHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  withCredentials: true,
});

// ✅ Fetch all expenses for a user
export const getExpenses = async (userId) => {
  const res = await axios.get(`${API_URL}/${userId}/expenses`, authHeader());
  return res.data;
};

// ✅ Add a new expense for a user
export const addExpense = async (userId, expense) => {
  const res = await axios.post(`${API_URL}/${userId}/expenses`, expense, authHeader());
  return res.data;
};

// ✅ Delete a specific expense
export const deleteExpense = async (userId, expenseId) => {
  await axios.delete(`${API_URL}/${userId}/expenses/${expenseId}`, authHeader());
};
