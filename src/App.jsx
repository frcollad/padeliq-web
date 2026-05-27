import "./App.css";
import { Routes, Route } from "react-router-dom";
import { AnalysisProvider } from "./context/AnalysisContext.jsx";
import Navbar from "./components/Navbar.jsx";
import HomeScreen from "./components/HomeScreen.jsx";
import UploadScreen from "./components/UploadScreen.jsx";
import ProcessingScreen from "./components/ProcessingScreen.jsx";
import ReportScreen from "./components/ReportScreen.jsx";
import PerformanceScreen from "./components/PerformanceScreen.jsx";

function App() {
  return (
    <AnalysisProvider>
      <div className="page">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/upload" element={<UploadScreen />} />
          <Route path="/processing" element={<ProcessingScreen />} />
          <Route path="/report" element={<ReportScreen />} />
          <Route path="/performance" element={<PerformanceScreen />} />
        </Routes>
      </div>
    </AnalysisProvider>
  );
}

export default App;
