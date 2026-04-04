import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { transactions } from "../data/data";

const data = [
  { name: "Food", value: 400 },
  { name: "Rent", value: 800 },
  { name: "Shopping", value: 300 },
];
const income = transactions
  .filter(t => t.type === "income")
  .reduce((acc, t) => acc + t.amount, 0);

const expense = transactions
  .filter(t => t.type === "expense")
  .reduce((acc, t) => acc + t.amount, 0);

const balance = income - expense;

const COLORS = ["#4f46e5", "#22c55e", "#f59e0b"];

const Dashboard = () => {
  return (
    <div>
      <div className="cards">
        <div className="card">💰 Balance: ₹{balance}</div>
        <div className="card">📈 Income: ₹{income}</div>
        <div className="card">📉 Expense: ₹{expense}</div>
      </div>

      <div className="chart">
        <h3>Spending Breakdown</h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={data} dataKey="value">
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;