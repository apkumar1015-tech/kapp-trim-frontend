import React from 'react';
import logo from '../assets/helmapps.png';
import '../App.css';
import { FaTachometerAlt, FaCogs, FaBoxOpen, FaChartLine, FaSignOutAlt } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';

const Sidebar = () => (
  <div className="sidebar">
    <img src={logo} alt="Industrial Machine Logo" className="logo" />
    <h2>KAPP-TRIM</h2>

    <nav className="menu">
      <ul>
        <li>
          <NavLink to="/" end>
            <FaTachometerAlt className="icon" />
            <span className="sideBar-Text">Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/PartBOM/cl/Parts">
            <FaBoxOpen className="icon" />
            <span className="sideBar-Text">Items</span>
          </NavLink>
        </li>
        <li className="sidebar-noa">
            <FaCogs className="icon" />
            <span className="sideBar-Text">Machines</span>
        </li>
        <li className="sidebar-noa">
            <FaChartLine className="icon" />
            <span className="sideBar-Text">Reports</span>
        </li>
        <li className="sidebar-noa">
            <FaSignOutAlt className="icon" />
            <span className="sideBar-Text">Logout</span>
        </li>
      </ul>
    </nav>
  </div>
);
export default Sidebar;
