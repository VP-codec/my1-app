import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import CityInfo from './components/CityInfo';
import MainAttraction from './components/MainAttraction';
import OtherAttractions from './components/OtherAttractions';
import Photos from './components/Photos';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="header">
          <h1>Рівне</h1>
          <nav>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Про місто</NavLink>
            <NavLink to="/main" className={({ isActive }) => isActive ? 'active' : ''}>Головна пам'ятка</NavLink>
            <NavLink to="/other" className={({ isActive }) => isActive ? 'active' : ''}>Інші пам'ятки</NavLink>
            <NavLink to="/photos" className={({ isActive }) => isActive ? 'active' : ''}>Фотографії</NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<CityInfo />} />
            <Route path="/main" element={<MainAttraction />} />
            <Route path="/other" element={<OtherAttractions />} />
            <Route path="/photos" element={<Photos />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;