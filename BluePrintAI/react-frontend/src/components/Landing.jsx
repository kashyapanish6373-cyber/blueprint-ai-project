import React from 'react';

export default function Landing({ setScreen }) {
  return (
    <div id="landing" className="screen active">
      <div className="hero">
        <div className="badge"><i className="ti ti-sparkles" style={{fontSize:'13px'}}></i> AI for Industry, Business &amp; Productivity</div>
        <h1>Know if your project will work — <em>before you build</em></h1>
        <p className="hero-sub">BlueprintAI evaluates feasibility, surfaces hidden risks, and recommends smarter decisions. In minutes, not months.</p>
        <div className="hero-actions">
          <button className="btn btn-primary btn-lg" onClick={() => setScreen('dashboard')}><i className="ti ti-brain"></i> Analyze a project</button>
          <button className="btn btn-ghost btn-lg" onClick={() => setScreen('report')}><i className="ti ti-player-play"></i> See a sample report</button>
        </div>
        <div className="hero-stats">
          <div className="stat"><div className="stat-num">5 min</div><div className="stat-lbl">vs. weeks of manual research</div></div>
          <div className="stat"><div className="stat-num">6+</div><div className="stat-lbl">data sources combined</div></div>
          <div className="stat"><div className="stat-num">100%</div><div className="stat-lbl">data-driven decisions</div></div>
        </div>
      </div>

      <div className="lp-section">
        <div className="eyebrow">How it works</div>
        <h2>From proposal to decision in 4 steps</h2>
        <p className="sub">Upload your documents, pick a location, and let the AI agents do the work.</p>
        <div className="steps">
          <div className="step"><div className="step-num">1</div><div><strong>Upload your proposal</strong><p>Drop in a PDF or Word doc. BlueprintAI reads and understands the full project scope.</p></div></div>
          <div className="step"><div className="step-num">2</div><div><strong>Select the location</strong><p>Pin the site on the map. The system pulls geospatial, demographic, and infrastructure data automatically.</p></div></div>
          <div className="step"><div className="step-num">3</div><div><strong>AI agents analyze in parallel</strong><p>Specialized agents evaluate traffic, environment, business risk, and cost simultaneously.</p></div></div>
          <div className="step"><div className="step-num">4</div><div><strong>Get your feasibility report</strong><p>A scored report with risk flags and actionable recommendations lands in minutes.</p></div></div>
        </div>
      </div>

      <div style={{background:'var(--surface)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', padding:'56px 32px'}}>
        <div style={{maxWidth:'900px', margin:'0 auto'}}>
          <div className="eyebrow">Features</div>
          <h2 style={{fontFamily:'var(--font-display)', fontSize:'26px', fontWeight:'600', marginBottom:'8px'}}>Everything planners need</h2>
          <p style={{fontSize:'14px', color:'var(--text-2)', marginBottom:'28px'}}>Built for the complexity of real infrastructure decisions.</p>
          <div className="feat-grid">
            <div className="feat"><div className="feat-icon ic-blue"><i className="ti ti-file-description"></i></div><strong>Proposal understanding</strong><p>Reads and reasons over full PDF or DOC project briefs using LLM agents.</p></div>
            <div className="feat"><div className="feat-icon ic-green"><i className="ti ti-map-pin"></i></div><strong>Geospatial analysis</strong><p>Maps, satellite data, and proximity intelligence via Google Earth Engine.</p></div>
            <div className="feat"><div className="feat-icon ic-amber"><i className="ti ti-alert-triangle"></i></div><strong>Risk detection</strong><p>Surfaces environmental, traffic, and business risks before construction begins.</p></div>
            <div className="feat"><div className="feat-icon ic-purple"><i className="ti ti-report-analytics"></i></div><strong>Executive report</strong><p>A scored, shareable feasibility report with clear next steps and alternatives.</p></div>
          </div>
        </div>
      </div>

      <div className="lp-section">
        <div className="eyebrow">Who it is for</div>
        <h2>Built for decisions that matter</h2>
        <p className="sub" style={{marginBottom:'24px'}}>From city planners to real estate developers — anyone who needs confidence before committing capital.</p>
        <div className="aud-grid">
          <div className="aud"><i className="ti ti-building-arch"></i><span>Government planners</span></div>
          <div className="aud"><i className="ti ti-home-2"></i><span>Real estate developers</span></div>
          <div className="aud"><i className="ti ti-building-factory-2"></i><span>Businesses and industries</span></div>
          <div className="aud"><i className="ti ti-leaf"></i><span>Environmental agencies</span></div>
          <div className="aud"><i className="ti ti-city"></i><span>Smart city teams</span></div>
        </div>
      </div>

      <div className="cta-strip">
        <h2>Analyze your first project — free</h2>
        <p>No credit card. No setup. Results in under 5 minutes.</p>
        <div className="cta-form">
          <input type="email" placeholder="your@email.com"/>
          <button onClick={() => setScreen('dashboard')}>Get access →</button>
        </div>
      </div>

      <div className="lp-footer">
        <div className="lp-footer-logo">Blueprint<span>AI</span> &nbsp;·&nbsp; <span style={{color:'var(--text-3)', fontSize:'12px', fontWeight:'400'}}>SS26 · AIH</span></div>
        <p>Team Demon Hunters · Polaris School of Technology</p>
        <p>© 2026 BlueprintAI</p>
      </div>
    </div>
  );
}
