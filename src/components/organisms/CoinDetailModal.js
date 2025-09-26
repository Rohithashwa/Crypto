import React, { useEffect, useState } from 'react';
import '../../styles/organisms.css';
import { fetchCoinById } from '../../api/coingecko';
import Loader from '../atoms/Loader';
import { formatCurrency } from '../../utils/formatters';

const CoinDetailModal = ({ coin, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!coin) return;
    setLoading(true);
    setError(null);
    fetchCoinById(coin.id)
      .then((d) => setDetails(d))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [coin]);

  if (!coin) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        {loading ? (
          <Loader />
        ) : error ? (
          <div className="error">Failed to load details. {error}</div>
        ) : details ? (
          <div className="modal-content">
            <div className="modal-header">
              <img src={details.image.small} alt={details.symbol} />
              <div>
                <h2>{details.name} <span className="small">{details.symbol.toUpperCase()}</span></h2>
                <div>Rank #{details.market_cap_rank}</div>
              </div>
            </div>
            <div className="modal-body">
              <div>Current Price: {formatCurrency(details.market_data.current_price.usd)}</div>
              <div>24h: {formatCurrency(details.market_data.price_change_24h)} ({details.market_data.price_change_percentage_24h?.toFixed(2)}%)</div>
              <div>Market Cap: {formatCurrency(details.market_data.market_cap.usd)}</div>
              <div>Circulating Supply: {details.market_data.circulating_supply?.toLocaleString()}</div>
              <div dangerouslySetInnerHTML={{ __html: details.description.en ? details.description.en.split('. ')[0] + '.' : '' }} />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default CoinDetailModal;
