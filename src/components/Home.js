import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="home-hero">
        <div className="home-hero-text">
          <p className="hero-label">Україна — Рівненська область</p>
          <h1 className="hero-title">Рівне</h1>
          <p className="hero-desc">
            Обласний центр на північному заході України. Місто з багатовіковою
            історією, зеленими парками і живим культурним життям.
          </p>
        </div>
        <div className="home-hero-stats">
          <div className="stat">
            <span className="stat-number">245 000</span>
            <span className="stat-label">мешканців</span>
          </div>
          <div className="stat">
            <span className="stat-number">1283</span>
            <span className="stat-label">рік заснування</span>
          </div>
          <div className="stat">
            <span className="stat-number">74 км²</span>
            <span className="stat-label">площа міста</span>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="page-header">
          <div className="accent-line"></div>
          <h2 className="page-title">Про місто</h2>
          <p className="page-subtitle">Загальна інформація про Рівне</p>
        </div>

        <div className="info-block">
          <p>
            Рівне — місто в північно-західній частині України, адміністративний центр
            Рівненської області. Розташоване на річці Устя, притоці Горині. Місто
            лежить на Волинській височині і має давню та цікаву історію.
          </p>
          <p>
            Перша письмова згадка про Рівне датується 1283 роком. Протягом століть
            місто переходило від одного правителя до іншого: литовські князі, польська
            корона, Російська імперія. Кожна епоха залишила свій слід у вигляді
            архітектурних пам'яток і культурних традицій.
          </p>
          <p>
            Сьогодні Рівне — це університетське місто з розвиненою інфраструктурою,
            кількома вищими навчальними закладами і активним молодіжним середовищем.
          </p>
        </div>
      </section>

      <section className="home-section">
        <div className="grid-2">
          <div className="card">
            <h3>Географія</h3>
            <p>
              Місто знаходиться приблизно за 300 кілометрів від Києва. Навколо Рівного
              розташовані Рівненський природний заповідник і численні озера Волинського
              Полісся.
            </p>
          </div>
          <div className="card">
            <h3>Клімат</h3>
            <p>
              Помірно-континентальний клімат. Літо тепле, зима відносно м'яка.
              Середня температура липня — плюс 19 градусів, січня — мінус 5 градусів.
            </p>
          </div>
          <div className="card">
            <h3>Економіка</h3>
            <p>
              У місті розвинені легка промисловість, харчова галузь і будівництво.
              Рівне є торговим і логістичним центром регіону.
            </p>
          </div>
          <div className="card">
            <h3>Освіта</h3>
            <p>
              У Рівному діють Національний університет водного господарства та
              природокористування, Рівненський державний гуманітарний університет
              та інші заклади вищої освіти.
            </p>
          </div>
        </div>
      </section>

      <section className="home-section home-transport">
        <div className="accent-line"></div>
        <h2 className="section-title">Транспорт і зв'язок</h2>
        <p className="section-text">
          Рівне — важливий транспортний вузол. Через місто проходять залізничні
          та автомобільні магістралі, що з'єднують захід і центр України.
          Міжнародний аеропорт розташований за кілька кілометрів від центру.
        </p>
      </section>
    </div>
  );
}

export default Home;