import React from 'react';

export default function Agents({ setScreen }) {
  return (
    <div id="agents" className="screen active">
      <div className="agents-page">
        <h2>Agent workflow</h2>
        <p className="sub">5 specialized AI agents ran in parallel to evaluate your project.</p>
        <div className="pipeline">

          <div className="agent-card">
            <div className="agent-card-hd">
              <div className="agent-avatar aa-blue"><i className="ti ti-file-description"></i></div>
              <div><h4>Proposal reader</h4><p>LLM — Gemini / GPT-4o</p></div>
              <div className="agent-status st-done"><i className="ti ti-circle-check"></i> Complete</div>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{width:'100%'}}></div></div>
            <div className="agent-findings">
              <div className="finding"><i className="ti ti-point"></i> Extracted project type: Commercial retail complex, G+4 floors</div>
              <div className="finding"><i className="ti ti-point"></i> Identified 3 key stakeholders: developer, municipal authority, end tenants.</div>
              <div className="finding"><i className="ti ti-point"></i> Flagged missing environmental clearance documentation in proposal.</div>
            </div>
          </div>

          <div className="agent-card">
            <div className="agent-card-hd">
              <div className="agent-avatar aa-green"><i className="ti ti-map-pin"></i></div>
              <div><h4>Geo AI agent</h4><p>Google Maps API · Earth Engine</p></div>
              <div className="agent-status st-done"><i className="ti ti-circle-check"></i> Complete</div>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{width:'100%'}}></div></div>
            <div className="agent-findings">
              <div className="finding"><i className="ti ti-point"></i> Site area: 2,200 sq.m. — adequate for proposed floor plan.</div>
              <div className="finding"><i className="ti ti-point"></i> 2 metro stations within 800m walking radius — high accessibility.</div>
              <div className="finding"><i className="ti ti-point"></i> Flood zone risk: negligible (Zone 1). Seismic zone: III.</div>
            </div>
          </div>

          <div className="agent-card">
            <div className="agent-card-hd">
              <div className="agent-avatar aa-amber"><i className="ti ti-car"></i></div>
              <div><h4>Traffic and demand agent</h4><p>Census API · Traffic data</p></div>
              <div className="agent-status st-done"><i className="ti ti-circle-check"></i> Complete</div>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{width:'100%'}}></div></div>
            <div className="agent-findings">
              <div className="finding"><i className="ti ti-point"></i> Daily footfall projection: 4,200–5,800 visitors based on demographics.</div>
              <div className="finding"><i className="ti ti-point"></i> Peak-hour congestion risk at junction — severity: moderate.</div>
              <div className="finding"><i className="ti ti-point"></i> Parking demand: 180 spaces required vs. 140 planned — gap of 40 spaces.</div>
            </div>
          </div>

        </div>
        <div style={{marginTop:'24px', display:'flex', gap:'10px'}}>
          <button className="btn btn-outline" onClick={() => setScreen('dashboard')}>← Back to dashboard</button>
          <button className="btn btn-primary" onClick={() => setScreen('report')}>View full report →</button>
        </div>
      </div>
    </div>
  );
}
