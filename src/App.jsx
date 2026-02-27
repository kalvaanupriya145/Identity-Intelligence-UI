import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import GraphExplorer from "./pages/GraphExplorer";

import Dashboard from "./pages/Dashboard";
import AnalyzeIdentity from "./pages/AnalyzeIdentity";
import RiskAssessment from "./pages/RiskAssessment";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="analyze" element={<AnalyzeIdentity />} />
          <Route path="risk" element={<RiskAssessment />} />
          <Route path="graph" element={<GraphExplorer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;