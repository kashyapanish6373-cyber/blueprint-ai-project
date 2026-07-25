import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Landing from './components/Landing';
import Dashboard from './components/Dashboard';
import Agents from './components/Agents';
import Report from './components/Report';
import Chatbot from './components/Chatbot';

export default function App() {
  const [screen, setScreen] = useState('landing');
  const [reportData, setReportData] = useState(null);

  const runSimulation = async (loc, type, budget) => {
    setScreen('agents'); // Show loading/pipeline screen immediately
    
    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project_name: type,
          business_idea: `A ${type} project located in ${loc} with a budget of ${budget}.`,
          location: loc,
          latitude: 26.9124, // Hardcoded for mockup purposes unless geocoded
          longitude: 75.7873
        })
      });
      
      if (!response.ok) throw new Error('Analysis failed');
      const data = await response.json();
      
      setReportData(data);
      // setScreen('report') will be triggered by Agents component when it finishes animating
    } catch (error) {
      console.error(error);
      alert('Failed to connect to backend. Is the FastAPI server running?');
      setScreen('dashboard');
    }
  };

  return (
    <>
      <Navbar setScreen={setScreen} />
      {screen === 'landing' && <Landing setScreen={setScreen} />}
      {screen === 'dashboard' && <Dashboard setScreen={setScreen} runSimulation={runSimulation} />}
      {screen === 'agents' && <Agents setScreen={setScreen} />}
      {screen === 'report' && <Report setScreen={setScreen} data={reportData} />}
      <Chatbot />
    </>
  );
}
