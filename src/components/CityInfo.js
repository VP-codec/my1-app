import React from 'react';

function CityInfo() {
  return (
    <div>
      <h2>Про місто Рівне</h2>
      <div className="card">
        <div className="info-row">
          <div className="info-box"><span>Область</span><strong>Рівненська</strong></div>
          <div className="info-box"><span>Населення</span><strong>~245 000</strong></div>
          <div className="info-box"><span>Засновано</span><strong>1283 рік</strong></div>
          <div className="info-box"><span>Площа</span><strong>71 км²</strong></div>
        </div>
        <p>Рівне — місто на північному заході України, адміністративний центр Рівненської області. Розташоване на річці Устя.</p>
        <p>Вперше згадується у літописах 1283 року. Місто пережило багато важливих подій: входило до складу Литовського князівства, Речі Посполитої та Російської імперії.</p>
        <p>Сьогодні Рівне — університетський центр із розвиненою інфраструктурою, відомий бурштиновим промислом та парками.</p>
      </div>
    </div>
  );
}

export default CityInfo;