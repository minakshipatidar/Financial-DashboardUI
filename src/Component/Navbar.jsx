import { FaBars } from "react-icons/fa";

const Navbar = ({ role, setRole, toggleSidebar }) => {
  return (
    <div className="navbar">
      
      {/* Title */}
      <h2 className="title">Finance Dashboard</h2>

       {/* ☰ Menu Button (mobile only) */}
      <button className="menu-btn" onClick={toggleSidebar}>
        <FaBars />
      </button>

      {/* Role Selector */}
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="role-select"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
      
    </div>
  );
};

export default Navbar;