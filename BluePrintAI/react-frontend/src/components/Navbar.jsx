import React from 'react';

export default function Navbar({ setScreen }) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => setScreen('landing')}>
        <div className="nav-mark"><i className="ti ti-building-skyscraper"></i></div>
        <span className="nav-name">Blueprint<span>AI</span></span>
      </div>
      <div className="nav-links">
        <a onClick={() => setScreen('landing')}>Home</a>
        <a onClick={() => setScreen('dashboard')}>Analyze</a>
        <a onClick={() => setScreen('agents')}>Agents</a>
        <a onClick={() => setScreen('report')}>Report</a>
      </div>
      <div className="nav-right">
        <button className="btn btn-outline btn-sm" onClick={() => setScreen('dashboard')}>Sign in</button>
        <button className="btn btn-primary btn-sm" onClick={() => setScreen('dashboard')}>Start free</button>
      </div>
    </nav>
  );
}
