import React from 'react';
import '../../styles/organisms.css';
import { formatCurrency, formatPercent } from '../../utils/formatters';

const CoinsTable = ({ coins = [], onRowClick }) => {
  return (
    <div className="coins-table-wrapper">
      <table className="coins-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Price</th>
            <th>24h</th>
            <th>Market Cap</th>
            <th>24h Volume</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((c) => (
            <tr key={c.id} onClick={() => onRowClick(c)} className="coins-row">
              <td>{c.market_cap_rank}</td>
              <td className="coin-name">
                <img src={c.image} alt={c.symbol} width="24" height="24" />
                <div className="coin-meta">
                  <div className="coin-title">{c.name}</div>
                  <div className="coin-symbol">{c.symbol.toUpperCase()}</div>
                </div>
              </td>
              <td>{formatCurrency(c.current_price)}</td>
              <td className={c.price_change_percentage_24h >= 0 ? 'green' : 'red'}>{formatPercent(c.price_change_percentage_24h)}</td>
              <td>{formatCurrency(c.market_cap)}</td>
              <td>{formatCurrency(c.total_volume)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CoinsTable;
