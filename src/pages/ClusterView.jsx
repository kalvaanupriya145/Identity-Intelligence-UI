import IdentifyGraph from "../graph/IdentifyGraph";

export default function ClusterView() {
  return (
    <div>
      <h1>Cluster Intelligence View</h1>

      <div style={panel}>
        <p>
          Visualizing identity clusters based on similarity and shared PII.
        </p>

        <IdentifyGraph />
      </div>
    </div>
  );
}

const panel = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
};