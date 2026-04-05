import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <h2>Welcome to the Incident Reporting System</h2>
      <nav>
        <ul>
          <li><Link to="/create-report">Create a Report</Link></li>
          <li><Link to="/incident-feed">Incident Feed</Link></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><Link to="/settings">Settings</Link></li>
          <li><Link to="/map">Map</Link></li>
        </ul>
      </nav>
    </div>
  );
};

export default Home;
