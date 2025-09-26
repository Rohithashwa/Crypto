import React from 'react';
import '../../styles/molecules.css';

const SortControls = ({ sortBy, setSortBy }) => (
  <div className="sort-controls">
    <label>Sort:</label>
    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
      <option value="market_cap_desc">Market Cap (desc)</option>
      <option value="price_desc">Price (desc)</option>
      <option value="price_asc">Price (asc)</option>
      <option value="change_desc">24h % (desc)</option>
      <option value="change_asc">24h % (asc)</option>
      <option value="volume_desc">24h Volume (desc)</option>
    </select>
  </div>
);

export default SortControls;
