import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";
import { useState } from "react";

export default function AnalyzeIdentity() {

  const [riskScore] = useState(82);

  const piiData = [
    { type: "Email", count: 3 },
    { type: "Phone", count: 1 },
    { type: "Location", count: 2 },
    { type: "Financial", count: 0 }
  ];

  const matches = [
    { platform: "LinkedIn", username: "alex.dev", similarity: 92 },
    { platform: "Twitter", username: "@alex_crypto", similarity: 88 },
    { platform: "GitHub", username: "alexdev123", similarity: 95 }
  ];

  return (
    <div>

      {/* Header */}
      <div style={header}>
        <h1>🧠 AI Identity Investigation Console</h1>
        <span style={{ color: "#a78bfa" }}>Deep Correlation Engine v2.1</span>
      </div>

      {/* Input Section */}
      <div style={glassPanel}>
        <h3>Enter Identity Details</h3>
        <div style={{ display: "flex", gap: "15px", marginTop: "15px" }}>
          <input style={input} placeholder="Username or Email" />
          <button style={button}>Analyze</button>
        </div>
      </div>

      {/* Risk + PII */}
      <div style={gridTwo}>

        {/* Risk Meter */}
        <div style={glassPanel}>
          <h3>Risk Score</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadialBarChart
              innerRadius="70%"
              outerRadius="100%"
              data={[{ name: "Risk", value: riskScore }]}
              startAngle={180}
              endAngle={0}
            >
              <RadialBar
                minAngle={15}
                dataKey="value"
                cornerRadius={15}
                fill="#ef4444"
              />
            </RadialBarChart>
          </ResponsiveContainer>

          <h2 style={{
            textAlign: "center",
            marginTop: "-20px",
            fontSize: "32px",
            color: "#ef4444"
          }}>
            {riskScore}%
          </h2>

          <p style={{ textAlign: "center", opacity: 0.7 }}>
            High Risk Identity Detected
          </p>
        </div>

        {/* PII Chart */}
        <div style={glassPanel}>
          <h3>PII Detection Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={piiData}>
              <XAxis dataKey="type" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Similarity Matches */}
      <div style={glassPanel}>
        <h3>Cross-Platform Similarity Matches</h3>

        {matches.map((m, i) => (
          <div key={i} style={{ marginBottom: "15px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{m.platform} — {m.username}</span>
              <span style={{ color: "#10b981" }}>{m.similarity}%</span>
            </div>

            <div style={progressBg}>
              <div style={{
                ...progressFill,
                width: `${m.similarity}%`
              }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Explanation */}
      <div style={glassPanel}>
        <h3>AI Risk Explanation</h3>
        <ul>
          <li>⚠ Detected financial scam-related keywords in bio</li>
          <li>⚠ Similar username pattern across 3 platforms</li>
          <li>⚠ Email found in breached dataset</li>
          <li>⚠ Unusual login activity patterns</li>
        </ul>
      </div>

      {/* Confidence */}
      <div style={glassPanel}>
        <h3>Model Confidence</h3>
        <h1 style={{ color: "#10b981", fontSize: "48px" }}>94%</h1>
        <p>Confidence in identity correlation accuracy</p>
      </div>

    </div>
  );
}

/* ---------------- STYLES ---------------- */

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "30px"
};

const gridTwo = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap",
  marginBottom: "25px"
};

const glassPanel = {
  background: "rgba(30,41,59,0.85)",
  backdropFilter: "blur(12px)",
  border: "1px solid rgba(139,92,246,0.3)",
  padding: "25px",
  borderRadius: "16px",
  flex: 1,
  minWidth: "350px",
  marginBottom: "25px",
  boxShadow: "0 0 30px rgba(139,92,246,0.2)"
};

const input = {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  width: "250px"
};

const button = {
  padding: "12px 20px",
  borderRadius: "8px",
  border: "none",
  background: "linear-gradient(90deg, #8b5cf6, #6366f1)",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold"
};

const progressBg = {
  height: "8px",
  background: "#0f172a",
  borderRadius: "10px",
  marginTop: "6px"
};

const progressFill = {
  height: "100%",
  background: "linear-gradient(90deg, #10b981, #22c55e)",
  borderRadius: "10px"
};