import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import MapExplorer from './components/MapExplorer';
import TravelGuide from './components/TravelGuide';
import WikiSearch from './components/WikiSearch';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/map" element={<MapExplorer />} />
        <Route path="/travel" element={<TravelGuide />} />
        <Route path="/wiki" element={<WikiSearch />} />
      </Routes>
    </Router>
  );
}

export default App;