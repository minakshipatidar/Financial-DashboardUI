import { useState } from "react";
import Sidebar from "./Component/Sidebar";
import Navbar from "./Component/Navbar";
import Dashboard from "./Component/Dashboard";
import Transactions from "./Component/Transaction";
import Insights from "./Component/Insights";
import "./App.css";

function App() {
  const [active, setActive] = useState("dashboard");
  const [role, setRole] = useState("viewer");

  const renderComponent = () => {
    if (active === "dashboard") return <Dashboard />;
    if (active === "transactions") return <Transactions role={role} />;
    if (active === "insights") return <Insights />;
  };

  return (
    <div className="app">
      <Sidebar setActive={setActive} active={active} />

      <div className="main">
        <Navbar role={role} setRole={setRole} />

        <div className="content">
          {renderComponent()}
        </div>
      </div>
    </div>
  );
}

export default App;