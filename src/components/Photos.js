import React, { useState } from 'react';
import './Photos.css';

function Photos() {
  const [showHint, setShowHint] = useState(false);

  const handleClick = () => {
    console.log('Вибачте :3 - Вадим Петров');
    setShowHint(true);
  };

  return (
    <div className="photos">
      <div className="page-header">
        <div className="accent-line"></div>
        <h1 className="page-title">Фото Рівного</h1>
        <p className="page-subtitle">Краса міста у різні пори року</p>
      </div>

      <div className="photos-empty">
        <button className="btn" onClick={handleClick}>
          фото немає бо так зійшлись зірки
        </button>

        {showHint && (
          <p className="photos-hint">
            Натисніть F12 (Відкрийте консоль).
          </p>
        )}
      </div>
    </div>
  );
}

export default Photos;