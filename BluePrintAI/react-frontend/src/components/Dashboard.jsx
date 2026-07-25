import React, { useState } from 'react';

export default function Dashboard({ setScreen, runSimulation }) {
  const [loc, setLoc] = useState('Sector 17, Chandigarh');
  const [type, setType] = useState('Commercial Project');
  const [budget, setBudget] = useState('₹5–50 Cr');
  const [mapQuery, setMapQuery] = useState('Sector 17, Chandigarh');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setUploadSuccess(false);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Upload failed');
      const data = await response.json();
      console.log('Upload successful:', data);
      setUploadSuccess(true);
    } catch (error) {
      console.error(error);
      alert('File upload failed. Is the backend running?');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRun = () => {
    runSimulation(loc, type, budget);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') {
      setMapQuery(loc);
    }
  };

  return (
    <div id="dashboard" className="screen active">
      <div className="dash">
        <div className="sidebar">
          <div>
            <div className="panel-lbl">Project proposal</div>
            <label className="upload-zone" style={{cursor: 'pointer', display: 'block', position: 'relative'}}>
              <input type="file" accept=".pdf,.doc,.docx" style={{display: 'none'}} onChange={handleFileUpload} />
              {isUploading ? (
                <>
                  <i className="ti ti-loader" style={{animation: 'spin 1s linear infinite'}}></i>
                  <p>Uploading and analyzing...</p>
                </>
              ) : uploadSuccess ? (
                <>
                  <i className="ti ti-check" style={{color: 'var(--green)'}}></i>
                  <p style={{color: 'var(--green)'}}>File uploaded & processed!</p>
                </>
              ) : (
                <>
                  <i className="ti ti-file-upload"></i>
                  <p>Drop PDF or DOC</p>
                  <span>Click to browse</span>
                </>
              )}
            </label>
          </div>
          <div className="field-grp">
            <label>Project type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option>Commercial Project</option>
              <option>Residential complex</option>
              <option>Industrial site</option>
              <option>Urban infrastructure</option>
            </select>
          </div>
          <div className="field-grp">
            <label>Location</label>
            <input 
              type="text" 
              value={loc} 
              onChange={(e) => setLoc(e.target.value)} 
              onKeyDown={handleKey}
              placeholder="Enter city or coordinates" 
            />
            <small style={{fontSize:'10px', color:'var(--text-3)', marginTop:'-2px'}}>Press Enter to update 3D map</small>
          </div>
          <div className="field-grp">
            <label>Budget range</label>
            <select value={budget} onChange={(e) => setBudget(e.target.value)}>
              <option>₹1–5 Cr</option>
              <option>₹5–50 Cr</option>
              <option>₹50–500 Cr</option>
              <option>₹500 Cr+</option>
            </select>
          </div>
          <div>
            <div className="panel-lbl">Analysis focus</div>
            <div className="tags">
              <span className="tag on">Traffic</span>
              <span className="tag on">Environment</span>
              <span className="tag on">Demographics</span>
              <span className="tag">Seismic</span>
              <span className="tag on">Business risk</span>
              <span className="tag">Utilities</span>
            </div>
          </div>
          <button className="run-btn" onClick={handleRun}>
            <i className="ti ti-brain"></i> Run analysis
          </button>
        </div>

        <div className="content">
          <div className="map-box" style={{padding: 0, perspective: '800px', background: 'transparent', overflow: 'hidden'}}>
            <iframe 
              src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=k&z=17&ie=UTF8&iwloc=&output=embed`}
              frameBorder="0" 
              scrolling="no" 
              style={{width: '100%', height: '100%', borderRadius: '12px', border: 'none', transform: 'rotateX(20deg) scale(1.15)', transformOrigin: 'center', transition: 'all 0.5s ease', boxShadow: '0 30px 60px rgba(0,0,0,0.4)'}}>
            </iframe>
          </div>

          <div className="score-card">
            <div className="dial-wrap">
              <svg width="120" height="88" viewBox="0 0 120 88" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="dg" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#DC2626"/>
                    <stop offset="50%" stopColor="#F59E0B"/>
                    <stop offset="100%" stopColor="#16A34A"/>
                  </linearGradient>
                </defs>
                <path d="M14,76 A50,50 0 0,1 106,76" fill="none" stroke="#E2E8F0" strokeWidth="9" strokeLinecap="round"/>
                <path d="M14,76 A50,50 0 0,1 106,76" fill="none" stroke="url(#dg)" strokeWidth="9" strokeLinecap="round" strokeDasharray="172" strokeDashoffset="43"/>
                <line x1="60" y1="76" x2="34" y2="30" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round"/>
                <circle cx="60" cy="76" r="5" fill="#0F172A"/>
                <text x="60" y="58" textAnchor="middle" fontSize="20" fontWeight="600" fill="#0F172A" fontFamily="Space Grotesk, sans-serif">75</text>
                <text x="60" y="72" textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="Inter, sans-serif">/ 100</text>
              </svg>
            </div>
            <div className="score-info">
              <div className="score-badge"><i className="ti ti-check" style={{fontSize:'13px'}}></i> Feasible</div>
              <div className="score-title">Feasibility score: 75 / 100</div>
              <div className="score-sub">Strong viability with 2 moderate risks to address before construction.</div>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => setScreen('report')}>Full report →</button>
          </div>

          <div className="metrics">
            <div className="metric"><div className="metric-lbl"><i className="ti ti-car"></i> Traffic load</div><div className="metric-val mv-warn">Medium</div></div>
            <div className="metric"><div className="metric-lbl"><i className="ti ti-leaf"></i> Env. impact</div><div className="metric-val mv-good">Low</div></div>
            <div className="metric"><div className="metric-lbl"><i className="ti ti-users"></i> Demand score</div><div className="metric-val mv-good">82%</div></div>
            <div className="metric"><div className="metric-lbl"><i className="ti ti-coins"></i> Est. ROI</div><div className="metric-val mv-good">14.2%</div></div>
          </div>

          <div>
            <div className="sec-hd"><div className="panel-lbl">Risk analysis</div><a onClick={() => setScreen('report')}>See full report →</a></div>
            <div className="risks">
              <div className="risk"><div className="risk-icon ri-med"><i className="ti ti-traffic-cone"></i></div><div className="risk-body"><strong>Traffic congestion risk</strong><p>Peak-hour bottleneck at NH-22 intersection — 340m from site.</p></div><span className="risk-badge rb-med">Moderate</span></div>
              <div className="risk"><div className="risk-icon ri-low"><i className="ti ti-building-community"></i></div><div className="risk-body"><strong>Zoning compliance</strong><p>Site falls within commercial zone C-2 — no variance needed.</p></div><span className="risk-badge rb-low">Low</span></div>
              <div className="risk"><div className="risk-icon ri-med"><i className="ti ti-droplet"></i></div><div className="risk-body"><strong>Water table sensitivity</strong><p>Groundwater at 4.2m depth — deep foundation review advised.</p></div><span className="risk-badge rb-med">Moderate</span></div>
              <div className="risk"><div className="risk-icon ri-low"><i className="ti ti-store"></i></div><div className="risk-body"><strong>Market saturation</strong><p>3 competing retail sites within 1.5km — differentiation needed.</p></div><span className="risk-badge rb-low">Low</span></div>
            </div>
          </div>

          <div>
            <div className="sec-hd"><div className="panel-lbl">AI recommendations</div><a onClick={() => setScreen('agents')}>View agents →</a></div>
            <div className="recs">
              <div className="rec"><i className="ti ti-route"></i> Add a dedicated service entry from Madhya Marg to reduce peak-hour pressure.</div>
              <div className="rec"><i className="ti ti-helmet"></i> Commission a geotechnical survey before finalizing foundation depth.</div>
              <div className="rec"><i className="ti ti-bulb"></i> Anchor with an experience category (food court or co-working) to outperform nearby retail.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
