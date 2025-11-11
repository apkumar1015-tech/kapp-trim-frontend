import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar.tsx';
import Dashboard from './components/Dashboard.tsx';
import ItemsPage from './components/ItemsPage.tsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const [sidebarVisible, setSidebarVisible] = useState<boolean>(true);

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  return (
    <Router>
      <div className={`app-container ${!sidebarVisible ? 'sidebar-collapsed' : ''}`}>
        {sidebarVisible && <Sidebar />}
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Dashboard toggleSidebar={toggleSidebar} />} />
            <Route path="/PartBOM/cl/Parts" element={<ItemsPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
