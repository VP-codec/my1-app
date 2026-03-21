import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Landmarks from './components/Landmarks';
import Photos from './components/Photos';
import Register from './components/Register';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/landmarks" element={<Landmarks />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>Рівне — місто на заході України</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;