
import { useState } from "react";

const Insights = ({ transactions = [] }) => {
  // ✅ SAFE DATA
  const safeTransactions = Array.isArray(transactions) ? transactions : [];

  // ✅ Clean data
  const cleanTransactions = safeTransactions.map((t) => ({
    ...t,
    type: (t.type || "").toLowerCase(),
    category: (t.category || "").trim().toLowerCase(),
    amount: Number(t.amount) || 0,
  }));

  // ✅ Month selector (default = current month)
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().getMonth()
  );

  const currentYear = new Date().getFullYear();

  // ✅ THIS MONTH EXPENSE (dynamic)
  const thisMonthExpense = cleanTransactions
    .filter((t) => {
      const date = new Date(t.date);
      return (
        t.type === "expense" &&
        date.getMonth() === selectedMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce((acc, t) => acc + t.amount, 0);

  // ✅ ALL TIME EXPENSE
  const totalExpense = cleanTransactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  // ✅ Category totals
  const categoryTotals = {};

  cleanTransactions.forEach((t) => {
    if (t.type === "expense" && t.category) {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  // ✅ Highest category
  const highestCategory =
    Object.keys(categoryTotals).length > 0
      ? Object.keys(categoryTotals).reduce((a, b) =>
          categoryTotals[a] > categoryTotals[b] ? a : b
        )
      : null;

  // ✅ Month names
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Insights</h2>

      {/* 📅 Month Selector */}
      <div style={{ marginBottom: "10px" }}>
        <label>Select Month: </label>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(Number(e.target.value))}
        >
          {months.map((m, index) => (
            <option key={index} value={index}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* 📊 Highest Spending */}
      <div className="insight-card">
        {highestCategory ? (
          <>
            📊 Highest spending: {highestCategory} (₹
            {categoryTotals[highestCategory]})
          </>
        ) : (
          "📊 No expense data"
        )}
      </div>

      {/* 📅 Selected Month Expense */}
      <div className="insight-card">
        📅 {months[selectedMonth]} expense: ₹{thisMonthExpense}
      </div>

      {/* 💰 Total Expense */}
      <div className="insight-card">
        💰 Total expense: ₹{totalExpense}
      </div>
    </div>
  );
};

export default Insights;