import React from 'react';
import '../../styles/templates.css';

const DashboardTemplate = ({ header, left, right }) => (
  <div className="dashboard-template">
    <header className="page-header">{header}</header>
    <div className="page-body">
      <main className="main-col">{left}</main>
      <aside className="side-col">{right}</aside>
    </div>
  </div>
);

export default DashboardTemplate;
