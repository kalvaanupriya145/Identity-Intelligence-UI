import { useState } from "react";
import axios from "axios";

export default function IngestProfiles() {
  const [json, setJson] = useState("");

  const handleUpload = async () => {
    await axios.post("http://localhost:8000/ingest", JSON.parse(json));
    alert("Profiles Ingested Successfully");
  };

  return (
    <div>
      <h1>OSINT Profile Ingestion</h1>

      <textarea
        rows="10"
        placeholder="Paste profile JSON here..."
        value={json}
        onChange={(e) => setJson(e.target.value)}
        style={{ width: "100%", marginBottom: "15px" }}
      />

      <button onClick={handleUpload}>Ingest Profiles</button>
    </div>
  );
}