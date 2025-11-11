import React from 'react';
import ActiveMachinesChart from './ActiveMachinesChart.tsx';
import ItemsPackedProgress from './ItemsPackedProgress.tsx';
import { FaBars, FaCog, FaTools, FaUserCircle } from 'react-icons/fa';
import '../App.css';

interface Machine {
  id: number;
  name: string;
  status: "Active" | "Inactive" | "Maintenance";
}

interface DashboardProps {
  toggleSidebar: () => void;
}

const activeMachines: Machine[] = [
  { id: 1, name: "Machine A", status: "Active" },
  { id: 2, name: "Machine B", status: "Inactive" },
  { id: 3, name: "Machine C", status: "Maintenance" },
];

const Dashboard = ({ toggleSidebar }: DashboardProps) => (
  <div className="dashboard">
    <div className="header-card">
      <FaBars className="menu-icon" onClick={toggleSidebar} />
      <h2>Dashboard</h2>
      <div className="header-right">
        <div className="profileicon-with-tooltip">
          <FaUserCircle className="profile-icon" />
          <span className="tooltip-profile-text">Profile</span>
        </div>
        <div className="icon-with-tooltip">
          <FaCog className="settings-icon" />
          <span className="tooltip-text">Settings</span>
        </div>
      </div>
    </div>
    {/* <div className="summary-section">
      <div className="summary-box">
        <h3 className="text-Dashboard" style={{ textAlign: 'left', width: '100%' }}>Active Machines</h3>
        <ActiveMachinesChart count={369} />
      </div>
      <div className="summary-box">
        <h3 className="text-Dashboard" style={{ textAlign: 'left', width: '100%' }}>Items Packed</h3>
        <ItemsPackedProgress percentage={90} size={180} />
      </div>
    </div>

    <div className="panel">
      <h3>Machines</h3>

      <div className="machine-table-header">
        <span className="machine-column-name">Name</span>
        <span className="machine-column-status">Status</span>
      </div>

      <ul className="active-machine-list">
        {activeMachines.map((machine) => (
          <li key={machine.id} className="machine-item">
            <span className="machine-column-name">{machine.name}</span>
            <span className={`machine-column-status ${machine.status.toLowerCase()}`}>
              {machine.status}
            </span>
          </li>
        ))}
      </ul>
    </div> */}
  </div>
);

export default Dashboard;
