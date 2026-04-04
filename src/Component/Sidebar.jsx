import {FaChartPie,FaList,FaLightbulb} from "react-icons/fa"

const Sidebar = ({ setActive, active }) => {
  return (
    <div className="sidebar">
      <h2 className="logo">💰 FinDash</h2>

      <button
        className={active === "dashboard" ? "active" : ""}
        onClick={() => setActive("dashboard")}
      >
        <FaChartPie /> Dashboard
      </button>

      <button
        className={active === "transactions" ? "active" : ""}
        onClick={() => setActive("transactions")}
      >
        <FaList /> Transactions
      </button>

      <button
        className={active === "insights" ? "active" : ""}
        onClick={() => setActive("insights")}
      >
        <FaLightbulb /> Insights
      </button>
    </div>
  );
};

export default Sidebar;