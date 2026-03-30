import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const weddingDate = '20 июня 2026';
const venue = 'Ресторан «Белый сад», Москва';
const timeline = [
  { time: '14:30', event: 'Сбор гостей' },
  { time: '15:00', event: 'Церемония' },
  { time: '16:00', event: 'Фуршет и фотосессия' },
  { time: '18:00', event: 'Банкет и танцы' }
];

function App() {
  return (
    <main className="page">
      <section className="hero card">
        <p className="subtitle">Мы женимся!</p>
        <h1>Анна & Дмитрий</h1>
        <p className="date">{weddingDate}</p>
        <p className="venue">{venue}</p>
        <a className="cta" href="#rsvp">
          Подтвердить присутствие
        </a>
      </section>

      <section className="card">
        <h2>Программа дня</h2>
        <ul className="timeline">
          {timeline.map((item) => (
            <li key={item.time}>
              <span>{item.time}</span>
              <p>{item.event}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card" id="rsvp">
        <h2>RSVP</h2>
        <p>
          Пожалуйста, подтвердите ваше присутствие до <strong>1 июня 2026</strong>.
        </p>
        <p>
          Телефон: <a href="tel:+79991234567">+7 (999) 123-45-67</a>
        </p>
        <p>
          Telegram: <a href="https://t.me/example">@example</a>
        </p>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
