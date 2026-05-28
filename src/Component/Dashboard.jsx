import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#4f46e5", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4"];

const Dashboard = ({ transactions = [] }) => {
  // ✅ Safety check (agar undefined aaye)
  const safeTransactions = Array.isArray(transactions) ? transactions : [];

  // ✅ Clean data
  const cleanTransactions = safeTransactions.map(t => ({
    ...t,
    type: (t.type || "").toLowerCase(),
    category: (t.category || "").trim().toLowerCase(),
    amount: Number(t.amount) || 0,
  }));

  // ✅ Income
  const income = cleanTransactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  // ✅ Expense
  const expense = cleanTransactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  // ✅ Category-wise totals
  const categoryTotals = {};

  cleanTransactions.forEach(t => {
    if (t.type === "expense" && t.category) {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  // ✅ Chart data
  const chartData = Object.keys(categoryTotals).map(key => ({
    name: key,
    value: categoryTotals[key],
  }));

  return (
    <div style={{ padding: "20px" }}>
      {/* 💰 Cards */}
      <div className="cards" style={{ display: "flex", gap: "10px" }}>
        <div className="card">💰 Balance: ₹{balance}</div>
        <div className="card">📈 Income: ₹{income}</div>
        <div className="card">📉 Expense: ₹{expense}</div>
      </div>

      {/* 📊 Chart */}
      <div className="chart" style={{ marginTop: "20px" }}>
        <h3>Spending Breakdown</h3>

        {/* ✅ Empty state */}
        {chartData.length === 0 ? (
          <p style={{ color: "gray" }}>No expense data available</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={chartData} dataKey="value" label>
                {chartData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default Dashboard;