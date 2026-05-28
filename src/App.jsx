import { useState, useEffect } from "react";
import Sidebar from "./Component/Sidebar";
import Navbar from "./Component/Navbar";
import Dashboard from "./Component/Dashboard";
import Transactions from "./Component/Transaction";
import Insights from "./Component/Insights";
import "./App.css";

function App() {
  const [active, setActive] = useState("dashboard");
  const [role, setRole] = useState("viewer");

  // ✅ Sidebar state (FIXED)
  const [showSidebar, setShowSidebar] = useState(false);

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  };

  // ✅ GLOBAL STATE
  const [transactions, setTransactions] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // ✅ Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("transactions"));
    if (Array.isArray(saved)) {
      setTransactions(saved);
    }
    setIsLoaded(true);
  }, []);

  // ✅ Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("transactions", JSON.stringify(transactions));
    }
  }, [transactions, isLoaded]);

  // 🔁 Dynamic rendering
  const renderComponent = () => {
    switch (active) {
      case "dashboard":
        return <Dashboard transactions={transactions} />;

      case "transactions":
        return (
          <Transactions
            role={role}
            transactions={transactions}
            setTransactions={setTransactions}
          />
        );

      case "insights":
        return <Insights transactions={transactions} />;

      default:
        return <Dashboard transactions={transactions} />;
    }
  };

  return (
    <div className="app">
      {/* ✅ Sidebar with toggle */}
      <Sidebar
        setActive={setActive}
        active={active}
        showSidebar={showSidebar}
        setShowSidebar={setShowSidebar}
      />

      <div className="main">
        {/* ✅ Navbar with toggle button */}
        <Navbar
          role={role}
          setRole={setRole}
          toggleSidebar={toggleSidebar}
        />

        <div className="content">{renderComponent()}</div>
      </div>
    </div>
  );
}

export default App;