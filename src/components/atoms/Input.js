import React from 'react';
import '../../styles/atoms.css';

const Input = ({ value, onChange, placeholder }) => (
  <input className="input" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
);

export default Input;
