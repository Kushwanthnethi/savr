import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

const BarChartComponent = ({ expenses }) => {
  // Group expenses by month
  const monthlyData = expenses.reduce((acc, expense) => {
    const month = new Date(expense.date).toLocaleString("default", { month: "short" });
    if (!acc[month]) {
      acc[month] = 0;
    }
    acc[month] += parseFloat(expense.amount);
    return acc;
  }, {});

  // Convert object to array for Recharts
  const chartData = Object.keys(monthlyData).map((month) => ({
    month,
    spending: monthlyData[month],
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="spending" fill="#4f46e5" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartComponent;
