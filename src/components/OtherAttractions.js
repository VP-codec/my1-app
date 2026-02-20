import React from 'react';

const attractions = [
  {
    id: 1,
    name: 'Свято-Успенська церква',
    year: 'XVII ст.',
    description: 'Одна з найстаріших споруд Рівного. Дерев\'яна церква є цінною архітектурною пам\'яткою міста.',
  },
  {
    id: 2,
    name: 'Краєзнавчий музей',
    year: '1896',
    description: 'Зберігає унікальні колекції з природи, археології та історії Волинського краю.',
  },
  {
    id: 3,
    name: 'Парк імені Т. Г. Шевченка',
    year: 'XIX ст.',
    description: 'Центральний парк міста з тінистими алеями, фонтанами та літньою естрадою.',
  },
  {
    id: 4,
    name: 'Бурштиновий ринок',
    year: 'Сучасність',
    description: 'Рівненщина — один із найбільших районів видобутку бурштину. Тут продають вироби з «сонячного каменю».',
  },
];

function OtherAttractions() {
  return (
    <div>
      <h2>Інші пам'ятки Рівного</h2>
      <div className="grid">
        {attractions.map((item) => (
          <div key={item.id} className="card">
            <h3 style={{ color: '#2c5f8a', marginBottom: '6px' }}>{item.name}</h3>
            <p style={{ color: '#f0c040', fontWeight: 'bold', margin: '0 0 10px 0', fontSize: '13px' }}>{item.year}</p>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OtherAttractions;