import React from 'react';

export default function Report({ setScreen, data }) {
  if (!data) {
    return (
      <div id="report" className="screen active">
        <div className="report-page" style={{textAlign:'center', paddingTop:'100px'}}>
          <h2>No Data Generated</h2>
          <p style={{color:'var(--text-2)', marginBottom:'20px'}}>Please run an analysis from the dashboard first.</p>
          <button className="btn btn-primary" onClick={() => setScreen('dashboard')}>Go to Dashboard</button>
        </div>
      </div>
    );
  }

  const ai = data.ai_analysis;
  
  return (
    <div id="report" className="screen active">
      <div className="report-page">
        <div className="report-header">
          <div>
            <h1>Feasibility Report: {data.project_name}</h1>
            <p style={{fontSize:'14px', color:'var(--text-2)', marginTop:'8px', maxWidth:'700px', lineHeight:'1.5'}}>{data.business_idea}</p>
            <div className="report-meta" style={{marginTop:'16px'}}>
              <div className="meta-item"><i className="ti ti-map-pin"></i> {data.location}</div>
              <div className="meta-item"><i className="ti ti-cloud"></i> {data.weather.temperature}°C, {data.weather.description}</div>
              <div className="meta-item"><i className="ti ti-robot"></i> AI Processed</div>
            </div>
          </div>
          <div className="report-actions">
            <button className="btn btn-primary btn-sm" onClick={() => setScreen('dashboard')}>← Dashboard</button>
          </div>
        </div>

        <div className="report-grid">
          <div className="report-card">
            <h3><i className="ti ti-chart-pie"></i> Final Verdict</h3>
            <div style={{marginTop: '12px'}}>
              <div style={{fontSize: '22px', fontWeight: '600', color: ai.overall_feasibility.includes('High') ? 'var(--green)' : 'var(--amber)'}}>
                {ai.overall_feasibility}
              </div>
              <p style={{fontSize:'13px', color:'var(--text-2)', marginTop:'8px', lineHeight:'1.6'}}>
                <strong>Verdict:</strong> {ai.final_verdict}
              </p>
              <div style={{display:'flex', gap:'12px', marginTop:'16px'}}>
                <div style={{background:'var(--bg)', padding:'10px', borderRadius:'8px', flex:1}}>
                  <div style={{fontSize:'11px', color:'var(--text-3)', textTransform:'uppercase'}}>Success Probability</div>
                  <div style={{fontSize:'15px', fontWeight:'600', marginTop:'4px'}}>{ai.success_probability}</div>
                </div>
                <div style={{background:'var(--bg)', padding:'10px', borderRadius:'8px', flex:1}}>
                  <div style={{fontSize:'11px', color:'var(--text-3)', textTransform:'uppercase'}}>Weather Risk</div>
                  <div style={{fontSize:'15px', fontWeight:'600', marginTop:'4px'}}>{data.weather_analysis.construction_risk}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="report-card" style={{background: 'var(--blue-light)', borderColor: 'var(--blue-mid)'}}>
            <h3 style={{color: 'var(--blue-dark)'}}><i className="ti ti-bulb"></i> Core Recommendation</h3>
            <p style={{fontSize:'13px', color:'#1E40AF', lineHeight:'1.7', marginTop:'12px'}}>
              {ai.recommendation}
            </p>
            <p style={{fontSize:'13px', color:'#1E40AF', lineHeight:'1.7', marginTop:'12px'}}>
              <strong>Weather Impact:</strong> {ai.weather_impact}
            </p>
          </div>
        </div>

        <div className="report-risks" style={{borderColor: '#BBF7D0', background: 'var(--green-light)'}}>
          <h3 style={{color: 'var(--green)'}}><i className="ti ti-thumb-up"></i> Key Advantages</h3>
          <ul style={{fontSize:'13px', color:'#15803D', lineHeight:'1.6', paddingLeft:'20px', marginTop:'12px', display:'flex', flexDirection:'column', gap:'8px'}}>
            {ai.advantages.map((adv, i) => <li key={i}>{adv}</li>)}
          </ul>
        </div>

        <div className="report-risks" style={{borderColor: '#FECACA', background: 'var(--red-light)'}}>
          <h3 style={{color: 'var(--red)'}}><i className="ti ti-alert-triangle"></i> Identified Risks</h3>
          <ul style={{fontSize:'13px', color:'#991B1B', lineHeight:'1.6', paddingLeft:'20px', marginTop:'12px', display:'flex', flexDirection:'column', gap:'8px'}}>
            {ai.risks.map((risk, i) => <li key={i}>{risk}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
