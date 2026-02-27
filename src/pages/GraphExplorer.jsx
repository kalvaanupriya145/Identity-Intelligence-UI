import ForceGraph2D  from "react-force-graph-2d";

export default function GraphExplorer() {

  const graphData = {
    nodes: [
      { id: "alex.dev", group: "identity", risk: "high" },
      { id: "LinkedIn", group: "platform" },
      { id: "Twitter", group: "platform" },
      { id: "GitHub", group: "platform" },
      { id: "Crypto Scam Keyword", group: "flag" },
      { id: "Breached Email", group: "flag" }
    ],
    links: [
      { source: "alex.dev", target: "LinkedIn" },
      { source: "alex.dev", target: "Twitter" },
      { source: "alex.dev", target: "GitHub" },
      { source: "alex.dev", target: "Crypto Scam Keyword" },
      { source: "alex.dev", target: "Breached Email" }
    ]
  };

  return (
    <div>
      <div style={header}>
        <h1>🕸 Identity Graph Explorer</h1>
        <span style={{ color: "#10b981" }}>Graph Database Visualization</span>
      </div>

      <div style={panel}>
        <ForceGraph2D
          graphData={graphData}
          nodeAutoColorBy="group"
          linkColor={() => "#8b5cf6"}
          nodeCanvasObject={(node, ctx, globalScale) => {
            const label = node.id;
            const fontSize = 14 / globalScale;
            ctx.font = `${fontSize}px Sans-Serif`;

            // Node Color Logic
            if (node.risk === "high") {
              ctx.fillStyle = "#ef4444";
            } else if (node.group === "platform") {
              ctx.fillStyle = "#3b82f6";
            } else if (node.group === "flag") {
              ctx.fillStyle = "#f59e0b";
            } else {
              ctx.fillStyle = "#10b981";
            }

            ctx.beginPath();
            ctx.arc(node.x, node.y, 8, 0, 2 * Math.PI, false);
            ctx.fill();

            ctx.fillStyle = "white";
            ctx.fillText(label, node.x + 10, node.y + 3);
          }}
        />
      </div>

      <div style={panel}>
        <h3>Graph Legend</h3>
        <ul>
          <li style={{ color: "#ef4444" }}>● High Risk Identity</li>
          <li style={{ color: "#3b82f6" }}>● Platform Accounts</li>
          <li style={{ color: "#f59e0b" }}>● Suspicious Indicators</li>
          <li style={{ color: "#10b981" }}>● Verified Identity</li>
        </ul>
      </div>
    </div>
  );
}

/* ---------- Styles ---------- */

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "25px"
};

const panel = {
  background: "rgba(30,41,59,0.95)",
  padding: "20px",
  borderRadius: "16px",
  marginBottom: "25px",
  boxShadow: "0 0 30px rgba(139,92,246,0.2)",
  height: "500px"
};