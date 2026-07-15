import React from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">

      <ul>

        <li><Link to="/">🏠 Home Overview</Link></li>
        <li><Link to="/Live-Feed">📈 Live Feed</Link></li>
        <li><Link to="/Market">📊 Markets</Link></li>
        <li><Link to="/Indices">📉 Indices</Link></li>
        <li><Link to="/Stocks">💹 Stocks</Link></li>
        <li><Link to="/Watch List">⭐ Watch List</Link></li>
        <li><Link to="/Portfolio">💼 Portfolio</Link></li>
        <li><Link to="/News">📰 News</Link></li>
        <li><Link to="/Calendar">📅 Calendar</Link></li>
        <li><Link to="/Settings">⚙ Settings</Link></li>

      </ul>

    </div>
  );
};

export default Sidebar;