import {FaChartPie,FaList,FaLightbulb} from "react-icons/fa"

const Sidebar = ({ setActive, active, showSidebar }) => {
  return (
    <div className={`sidebar ${showSidebar ? "show" : ""}`}>
      <h2 className="logo">💰 FinDash</h2>

      <button
        className={active === "dashboard" ? "active" : ""}
        onClick={() => setActive("dashboard")}
      >
        Dashboard
      </button>

      <button
        className={active === "transactions" ? "active" : ""}
        onClick={() => setActive("transactions")}
      >
        Transactions
      </button>

      <button
        className={active === "insights" ? "active" : ""}
        onClick={() => setActive("insights")}
      >
        Insights
      </button>
    </div>
  );
};

export default Sidebar;