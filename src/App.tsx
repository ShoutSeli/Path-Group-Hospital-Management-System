import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NewSubmission from "./Pages/NewSubmission";
import LabResults from "./Pages/LabResults";
import Settings from "./Pages/Settings";
import APIConfig from "./Pages/APIConfig";

function App() {
  return (
    <Router>
      <Routes>
        {/* Settings is now the default route */}
        <Route path="/" element={<Settings />} />

        {/* New Submission */}
        <Route path="/new-submission" element={<NewSubmission />} />

        {/* Lab Results */}
        <Route path="/lab-results" element={<LabResults />} />

        {/* API Configuration */}
        <Route path="/api-configuration" element={<APIConfig />} />
      </Routes>
    </Router>
  );
}

export default App;
