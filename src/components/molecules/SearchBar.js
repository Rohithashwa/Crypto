import React from 'react';
import Input from '../atoms/Input';
import '../../styles/molecules.css';

const SearchBar = ({ value, onChange }) => (
  <div className="search-bar">
    <Input value={value} onChange={onChange} placeholder="Search by name or symbol" />
  </div>
);

export default SearchBar;
