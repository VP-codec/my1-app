import React, { useState } from 'react';
import './Landmarks.css';

const landmarksData = [
  {
    id: 1,
    name: 'Воскресенський собор',
    category: 'Релігія',
    year: '1895',
    address: 'вул. Соборна, 14',
    description:
      'Один з найвизначніших православних соборів міста. Збудований наприкінці XIX століття у псевдовізантійському стилі. Є архітектурною домінантою центру Рівного і одним із символів міста.',
  },
  {
    id: 2,
    name: 'Замок Любарта',
    category: 'Історія',
    year: 'XIV ст.',
    address: 'вул. Замкова, 1',
    description:
      'Середньовічний замок, збудований литовським князем Любартом у XIV столітті. Сьогодні тут розміщено краєзнавчий музей. Одна з найстаріших споруд на Рівненщині.',
  },
  {
    id: 3,
    name: 'Рівненський краєзнавчий музей',
    category: 'Культура',
    year: '1906',
    address: 'вул. Шкільна, 2',
    description:
      `Заснований на початку XX століття, музей зберігає тисячі експонатів, пов'язаних з природою, археологією та історією Волинського краю від давніх часів до сучасності.`,
  },
  {
    id: 4,
    name: 'Парк Шевченка',
    category: 'Природа',
    year: '1928',
    address: 'вул. Паркова',
    description:
      'Центральний парк культури і відпочинку. Понад 20 гектарів зелені в серці міста. Тут є алеї для прогулянок, ставки, дитячі майданчики і відкрита сцена.',
  },
  {
    id: 5,
    name: 'Театр ім. Миколи Островського',
    category: 'Культура',
    year: '1939',
    address: 'майдан Просвіти, 1',
    description:
      `Рівненський академічний музично-драматичний театр. Репертуар включає класичні та сучасні постановки. Будівля є пам'яткою архітектури радянського конструктивізму.`,
  },
  {
    id: 6,
    name: 'Рівненський зоопарк',
    category: 'Природа',
    year: '1958',
    address: 'вул. Зоопаркова, 8',
    description:
      'Один з найстаріших зоопарків України. Займає площу близько 22 гектарів і є домом для понад двохсот видів тварин. Популярне місце відпочинку для сімей.',
  },
];

const categories = ['Всі', 'Релігія', 'Історія', 'Культура', 'Природа'];

function Landmarks() {
  const [activeCategory, setActiveCategory] = useState('Всі');

  const filtered =
    activeCategory === 'Всі'
      ? landmarksData
      : landmarksData.filter((l) => l.category === activeCategory);

  return (
    <div className="landmarks">
      <div className="page-header">
        <div className="accent-line"></div>
        <h1 className="page-title">Пам'ятки Рівного</h1>
        <p className="page-subtitle">Архітектура, культура і природа міста</p>
      </div>

      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="landmarks-list">
        {filtered.map((landmark) => (
          <div key={landmark.id} className="landmark-card">
            <div className="landmark-meta">
              <span className="landmark-category">{landmark.category}</span>
              <span className="landmark-year">{landmark.year}</span>
            </div>
            <h3 className="landmark-name">{landmark.name}</h3>
            <p className="landmark-address">{landmark.address}</p>
            <p className="landmark-desc">{landmark.description}</p>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="no-results">Нічого не знайдено у цій категорії.</p>
      )}
    </div>
  );
}

export default Landmarks;