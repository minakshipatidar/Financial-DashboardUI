import { useState, useEffect } from "react";

const initialData = [
  { id: 1, date: "2026-04-01", amount: 500, category: "Food", type: "expense" },
  { id: 2, date: "2026-04-02", amount: 2000, category: "Salary", type: "income" },
];

const Transactions = ({ role }) => {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : initialData;
  });

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  // 💾 Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(data));
  }, [data]);

  // 🔍 Filter
  const filtered = data.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  // ➕ Handle Add
  const handleAdd = () => {
    const newTransaction = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
    };

    setData([...data, newTransaction]);
    setForm({ date: "", amount: "", category: "", type: "expense" });
    setShowForm(false);
  };

  return (
    <div>
      <h2>Transactions</h2>

      <input
        placeholder="Search category..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ✅ Add Button */}
      {role === "admin" && (
        <button onClick={() => setShowForm(!showForm)}>
          ➕ Add Transaction
        </button>
      )}

      {/* ✅ Form */}
      {showForm && (
        <div style={{ marginTop: "10px" }}>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button onClick={handleAdd}>Save</button>
        </div>
      )}

      {/* ✅ Table */}
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>₹{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Transactions;