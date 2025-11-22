import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/stylehome.css';
import logo from '../assets/images/pininfologo.jpg';
import mapImage from '../assets/images/mapofindiaolivecolor.png';

const Home = () => {
  return (
    <div className="main-container">
      <div className="content-panel">
        <header className="header">
          <img src={logo} alt="Pin Info Logo" className="logo" />
          <div className="actions">
            <Link to="/login" className="btn btn-primary">Login</Link>
            <Link to="/login" className="btn btn-primary">Sign Up</Link>
          </div>
        </header>

        <main className="main-content">
          <h1>Welcome Home</h1>
          <p>
            Introducing an entirely new way to explore and organize information about your favorite neighborhoods around the world.
          </p>
        </main>
      </div>

      <div 
        className="image-panel"
        style={{ backgroundImage: `url(${mapImage})` }}
        aria-label="Map of India in olive color."
      >
      </div>
    </div>
  );
};

export default Home;