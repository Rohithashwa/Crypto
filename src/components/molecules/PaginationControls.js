import React from 'react';
import Button from '../atoms/Button';
import '../../styles/molecules.css';

const PaginationControls = ({ page, setPage, perPage, setPerPage }) => (
  <div className="pagination-controls">
    <Button onClick={() => setPage(Math.max(1, page - 1))}>&lt; Prev</Button>
    <div className="page-indicator">Page {page}</div>
    <Button onClick={() => setPage(page + 1)}>Next &gt;</Button>
    <select value={perPage} onChange={(e) => setPerPage(Number(e.target.value))}>
      <option value={10}>10</option>
      <option value={20}>20</option>
      <option value={50}>50</option>
    </select>
  </div>
);

export default PaginationControls;
