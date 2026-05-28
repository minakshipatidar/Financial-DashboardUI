
import { useState } from "react";

const Transactions = ({ role, transactions, setTransactions }) => {
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  // ✅ SAFE DATA (no crash)
  const data = Array.isArray(transactions) ? transactions : [];

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  // 🔍 Filter
  const filtered = data.filter((t) =>
    (t.category || "").toLowerCase().includes(search.toLowerCase())
  );

  // ✅ SAVE (Add + Edit)
  const handleSave = () => {
    if (!form.date || !form.amount || !form.category) {
      alert("Please fill all fields");
      return;
    }

    const newTransaction = {
      id: editId || Date.now(),
      ...form,
      amount: Number(form.amount),
      category: form.category.trim(),
      type: form.type.toLowerCase(),
    };

    if (editId) {
      // ✏️ Edit
      const updated = data.map((t) =>
        t.id === editId ? newTransaction : t
      );
      setTransactions(updated);
      setEditId(null);
    } else {
      // ➕ Add
      setTransactions([...data, newTransaction]);
    }

    // Reset form
    setForm({
      date: "",
      amount: "",
      category: "",
      type: "expense",
    });
    setShowForm(false);
  };

  // ✏️ Edit
  const handleEdit = (t) => {
    setForm(t);
    setEditId(t.id);
    setShowForm(true);
  };

  // ❌ Delete
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    const updated = data.filter((t) => t.id !== id);
    setTransactions(updated);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Transactions</h2>

      {/* 🔍 Search */}
      <input
        placeholder="Search category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ➕ Add Button */}
      {role === "admin" && (
        <button onClick={() => setShowForm(!showForm)}>
          ➕ Add Transaction
        </button>
      )}

      {/* 📝 Form */}
      {showForm && (
        <div style={{ marginTop: "10px" }}>
          <input
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <button onClick={handleSave}>
            {editId ? "Update" : "Save"}
          </button>
        </div>
      )}

      {/* 📊 Table */}
      <table style={{ marginTop: "15px", width: "100%" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="5">No transactions found</td>
            </tr>
          ) : (
            filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>₹{t.amount}</td>
                <td>{t.category}</td>
                <td>{t.type}</td>

                <td>
                  <button onClick={() => handleEdit(t)}>✏️</button>
                  <button onClick={() => handleDelete(t.id)}>❌</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Transactions;