import React from 'react';
import '../../styles/organisms.css';

const Highlights = ({ topGainers = [], topLosers = [], topVolume = [], trending = [] }) => {
  return (
    <div className="highlights-grid">
      <section className="highlight-card">
        <h3>Top Gainers (24h)</h3>
        <ul>
          {topGainers.map((c) => (
            <li key={c.id}>
              <img src={c.image} alt={c.symbol} />
              <div>{c.name} <span className="small">{c.symbol.toUpperCase()}</span></div>
              <div className="green small">{c.price_change_percentage_24h?.toFixed(2)}%</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="highlight-card">
        <h3>Top Losers (24h)</h3>
        <ul>
          {topLosers.map((c) => (
            <li key={c.id}>
              <img src={c.image} alt={c.symbol} />
              <div>{c.name} <span className="small">{c.symbol.toUpperCase()}</span></div>
              <div className="red small">{c.price_change_percentage_24h?.toFixed(2)}%</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="highlight-card">
        <h3>Highest Volume</h3>
        <ul>
          {topVolume.map((c) => (
            <li key={c.id}>
              <img src={c.image} alt={c.symbol} />
              <div>{c.name} <span className="small">{c.symbol.toUpperCase()}</span></div>
              <div className="small">Vol: {Number(c.total_volume).toLocaleString()}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="highlight-card">
        <h3>Trending</h3>
        <ul>
          {trending.map((t) => (
            <li key={t.item.id}>
              <img src={t.item.thumb} alt={t.item.symbol} />
              <div>{t.item.name} <span className="small">{t.item.symbol.toUpperCase()}</span></div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Highlights;
