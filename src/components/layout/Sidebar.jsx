import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={{
      width: "220px",
      background: "#1e293b",
      padding: "20px"
    }}>
      <h2>Cyber AI</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" }}>
        <Link to="/">Dashboard</Link>
        <Link to="/analyze">Analyze Identity</Link>
        <Link to="/risk">Risk Assessment</Link>
        <Link to="/graph">Graph Explorer</Link>
      </div>
    </div>
  );
}