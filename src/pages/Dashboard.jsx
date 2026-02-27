import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from "recharts";

export default function Dashboard() {

  const trendData = [
    { month: "Jan", risk: 40 },
    { month: "Feb", risk: 55 },
    { month: "Mar", risk: 48 },
    { month: "Apr", risk: 70 },
    { month: "May", risk: 65 },
    { month: "Jun", risk: 80 },
  ];

  const activityData = [
    { time: "10:00", value: 12 },
    { time: "11:00", value: 18 },
    { time: "12:00", value: 25 },
    { time: "13:00", value: 30 },
    { time: "14:00", value: 22 },
  ];

  const riskDistribution = [
    { name: "Low", value: 45 },
    { name: "Medium", value: 35 },
    { name: "High", value: 20 },
  ];

  const COLORS = ["#10b981", "#f59e0b", "#ef4444"];

  return (
    <div>

      {/* Header */}
      <div style={header}>
        <h1>🛡 Identity Intelligence Command Center</h1>
        <span style={{ color: "#10b981" }}>● System Operational</span>
      </div>

      {/* KPI Cards */}
      <div style={cardContainer}>
        <StatCard title="Profiles Linked" value="26K" color="#3b82f6" progress={85} />
        <StatCard title="Active Clusters" value="312" color="#8b5cf6" progress={70} />
        <StatCard title="PII Detected" value="1,247" color="#f59e0b" progress={60} />
        <StatCard title="High Risk Identities" value="84" color="#ef4444" progress={40} />
      </div>

      {/* Charts Section */}
      <div style={gridTwo}>

        <div style={panel}>
          <h3>Risk Trend Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <XAxis dataKey="month" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="risk"
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={panel}>
          <h3>Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskDistribution}
                dataKey="value"
                outerRadius={100}
                innerRadius={60}
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Live Activity & Top Risks */}
      <div style={gridTwo}>

        <div style={panel}>
          <h3>Live Threat Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={activityData}>
              <XAxis dataKey="time" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#ef4444"
                fill="#ef4444"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={panel}>
          <h3>Top High-Risk Identities</h3>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th>User</th>
                <th>Platform</th>
                <th>Risk Score</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>alex_crypto</td>
                <td>Twitter</td>
                <td style={{ color: "#ef4444" }}>92%</td>
              </tr>
              <tr>
                <td>john_dev123</td>
                <td>GitHub</td>
                <td style={{ color: "#f59e0b" }}>78%</td>
              </tr>
              <tr>
                <td>sarah_marketing</td>
                <td>LinkedIn</td>
                <td style={{ color: "#ef4444" }}>88%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

/* ------------------ Components ------------------ */

function StatCard({ title, value, color, progress }) {
  return (
    <div style={{
      background: `linear-gradient(135deg, ${color}, #1e293b)`,
      padding: "20px",
      borderRadius: "14px",
      flex: "1",
      minWidth: "220px",
      boxShadow: `0 0 25px ${color}55`,
      transition: "0.3s"
    }}>
      <h2>{value}</h2>
      <p>{title}</p>

      <div style={{
        background: "#0f172a",
        borderRadius: "10px",
        height: "6px",
        marginTop: "15px"
      }}>
        <div style={{
          width: `${progress}%`,
          height: "100%",
          background: "#ffffff",
          borderRadius: "10px"
        }}></div>
      </div>
    </div>
  );
}

/* ------------------ Styles ------------------ */

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "25px"
};

const cardContainer = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap"
};

const gridTwo = {
  display: "flex",
  gap: "20px",
  marginTop: "30px",
  flexWrap: "wrap"
};

const panel = {
  background: "rgba(30,41,59,0.9)",
  padding: "20px",
  borderRadius: "14px",
  flex: "1",
  minWidth: "350px",
  boxShadow: "0 0 30px rgba(139,92,246,0.2)"
};

const tableStyle = {
  width: "100%",
  marginTop: "15px",
  borderCollapse: "collapse",
  color: "white"
};