const Navbar = ({ role, setRole }) => {
  return (
    <div className="navbar">
      <h2>Finance Dashboard</h2>

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};

export default Navbar;