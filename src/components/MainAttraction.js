import React from 'react';

function MainAttraction() {
  return (
    <div>
      <h2>Головна пам'ятка</h2>
      <div className="card">
        <h3 style={{ color: '#2c5f8a', marginBottom: '16px' }}>
          Рівненський обласний академічний музично-драматичний театр
        </h3>
        <div className="info-row">
          <div className="info-box"><span>Засновано</span><strong>1939 рік</strong></div>
          <div className="info-box"><span>Тип</span><strong>Драматичний театр</strong></div>
          <div className="info-box"><span>Статус</span><strong>Академічний</strong></div>
        </div>
        <p>Рівненський театр — головна культурна пам'ятка міста. Будівля у стилі класицизму є справжньою окрасою центру Рівного та одним із найпізнаваніших символів міста.</p>
        <p>За десятиліття роботи театр поставив сотні вистав — від класики до сучасних українських п'єс. Площа перед театром є улюбленим місцем відпочинку містян.</p>
      </div>
    </div>
  );
}

export default MainAttraction;