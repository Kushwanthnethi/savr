import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import * as XLSX from "xlsx";
import axios from "axios";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true); // ✅ track user loading
  const token = localStorage.getItem("token");

  // ✅ Load user from localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser && storedUser !== "undefined") {
        const parsedUser = JSON.parse(storedUser);

        if (!parsedUser.id && parsedUser._id) {
          parsedUser.id = parsedUser._id;
        }

        setUser(parsedUser);
      } else {
        navigate("/login");
      }
    } catch (err) {
      console.error("Error parsing user:", err);
      localStorage.removeItem("user");
      navigate("/login");
    } finally {
      setUserLoading(false); // ✅ finished checking
    }
  }, [navigate]);

  const userId = user?.id;

  const categories = ["Food", "Travel", "Shopping", "Entertainment", "Other"];

  const authHeaders = token
    ? { headers: { Authorization: `Bearer ${token}` } }
    : {};

  // ✅ Load expenses
  useEffect(() => {
    const fetchExpenses = async () => {
      if (!userId) return;
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          `http://localhost:8080/api/users/${userId}/expenses`,
          authHeaders
        );
        setExpenses(res.data);
      } catch (err) {
        console.error("Error fetching expenses:", err);
        setError("Failed to fetch expenses. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, [userId]);

  // ✅ Add Expense
  const handleAddExpense = async () => {
    if (!desc || !amount) return;
    const newExpense = {
      description: desc,
      amount: parseFloat(amount),
      category,
      date: date || new Date().toISOString().split("T")[0],
    };

    try {
      setError(null);
      const res = await axios.post(
        `http://localhost:8080/api/users/${userId}/expenses`,
        newExpense,
        authHeaders
      );
      setExpenses((prev) => [...prev, res.data]);
      setDesc("");
      setAmount("");
      setCategory("Food");
      setDate("");
    } catch (err) {
      console.error("Error adding expense:", err);
      setError("Failed to add expense. Please try again.");
    }
  };

  // ✅ Delete Expense
  const handleDelete = async (expenseId) => {
    try {
      setError(null);
      await axios.delete(
        `http://localhost:8080/api/users/${userId}/expenses/${expenseId}`,
        authHeaders
      );
      setExpenses((prev) => prev.filter((exp) => (exp.id || exp._id) !== expenseId));
    } catch (err) {
      console.error("Error deleting expense:", err);
      setError("Failed to delete expense. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  // ✅ Filter + Stats
  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((exp) => exp.category === filter);

  const totalExpense = filteredExpenses.reduce(
    (sum, exp) => sum + exp.amount,
    0
  );

  const pieData = categories
    .map((cat) => ({
      name: cat,
      value: expenses
        .filter((exp) => exp.category === cat)
        .reduce((sum, exp) => sum + exp.amount, 0),
    }))
    .filter((d) => d.value > 0);

  const COLORS = ["#0d6efd", "#198754", "#dc3545", "#ffc107", "#6f42c1"];

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(expenses);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Expenses");
    XLSX.writeFile(workbook, "expenses.xlsx");
  };

  if (userLoading) {
    return <p>Loading dashboard...</p>; // ✅ wait until user is loaded
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold">Dashboard</h2>
        {user && (
          <button className="btn btn-outline-danger" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {!userId ? (
        <p className="text-danger">⚠ Please login first to see your expenses</p>
      ) : (
        <>
          {/* Add Expense */}
          <Card title="Add Expense">
            <div className="d-flex flex-wrap gap-2 mb-3">
              <input
                type="text"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Description"
                className="form-control"
              />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount"
                className="form-control"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="form-select"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="form-control"
              />

              <button onClick={handleAddExpense} className="btn btn-primary">
                ➕ Add
              </button>
            </div>
          </Card>

          {/* Filter */}
          <Card title="Filter by Category">
            <div className="d-flex flex-wrap gap-2">
              {["All", ...categories].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`btn ${
                    filter === cat ? "btn-success" : "btn-outline-secondary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Card>

          {/* Expenses List */}
          <Card title="Expenses List">
            {loading ? (
              <p>Loading expenses...</p>
            ) : (
              <>
                <ul className="list-group mb-3">
                  {filteredExpenses.map((exp) => (
                    <li
                      key={exp.id || exp._id}
                      className="list-group-item d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <p className="fw-semibold mb-0">
                          {exp.description || (
                            <span className="text-muted">No Description</span>
                          )}
                        </p>
                        <small className="text-muted">
                          {(exp.date || "No Date") +
                            " | " +
                            (exp.category || "")}
                        </small>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold">₹ {exp.amount || 0}</span>
                        <button
                          onClick={() => handleDelete(exp.id || exp._id)}
                          className="btn btn-sm btn-danger"
                        >
                          ❌
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="fw-bold">Total: ₹ {totalExpense}</p>
                <button onClick={exportToExcel} className="btn btn-success">
                  📊 Export to Excel
                </button>
              </>
            )}
          </Card>

          {/* Pie Chart */}
          <Card title="Expense Breakdown">
            {pieData.length > 0 ? (
              <PieChart width={400} height={300}>
                <Pie
                  data={pieData}
                  cx={200}
                  cy={150}
                  innerRadius={60}
                  outerRadius={120}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            ) : (
              <div className="text-muted">No data to display</div>
            )}
          </Card>
        </>
      )}
    </div>
  );
};

export default Dashboard;
