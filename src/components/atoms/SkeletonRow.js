import React from 'react';
import '../../styles/atoms.css';

const SkeletonRow = ({ cols = 6 }) => (
  <tr className="skeleton-row">
    {Array.from({ length: cols }).map((_, i) => (
      <td key={i}><div className="skeleton-cell" /></td>
    ))}
  </tr>
);

export default SkeletonRow;
