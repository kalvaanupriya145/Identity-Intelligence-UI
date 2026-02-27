export default function SystemErrors() {

  const logs = [
    { module: "Fraud Engine", status: "High Alert" },
    { module: "Similarity Engine", status: "Operational" },
    { module: "Graph DB", status: "Connected" }
  ];

  return (
    <div>
      <h1>System Monitoring</h1>

      <div style={panel}>
        {logs.map((log, i) => (
          <p key={i}>
            <strong>{log.module}:</strong> {log.status}
          </p>
        ))}
      </div>
    </div>
  );
}

const panel = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
};