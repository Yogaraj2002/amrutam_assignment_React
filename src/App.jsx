import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "../src/Components/Header";
import Sidebar from "../src/Components/Sidebar";
import AffiliateDashboard from "../src/pages/AffiliateDashboard";
import ReferralTool from "../src/pages/ReferalTool";
import EarningHistory from "../src/pages/EarningHistory";
import "./App.css";

function App() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const toggleSidebar = () => {
    setIsCollapsed(prev => !prev);
  };
  return (
      <Router>
      <div className="main-layout">
        <Header toggleSidebar={toggleSidebar} /> 
        <Sidebar isCollapsed={isCollapsed} /> 
        <div className={`content-area ${isCollapsed ? 'shifted' : ''}`}>
          <Routes>
            <Route path="/" element={<Navigate to="/affiliate/dashboard" />} />
            <Route path="/affiliate/dashboard" element={<AffiliateDashboard />} />
            <Route path="/affiliate/referral-tool" element={<ReferralTool />} />
            <Route path="/affiliate/earning-history" element={<EarningHistory />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
