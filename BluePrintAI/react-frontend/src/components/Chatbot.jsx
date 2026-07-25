import React, { useState, useEffect, useRef } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm BlueprintAI. I can help you analyze building plans or navigate the dashboard.", isAi: true }
  ]);
  const [input, setInput] = useState("");
  const botRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!botRef.current || isOpen) return;
      const rect = botRef.current.getBoundingClientRect();
      const botX = rect.left + rect.width / 2;
      const botY = rect.top + rect.height / 2;
      
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      
      const angleX = (botY - mouseY) / 12;
      const angleY = (mouseX - botX) / 12;
      
      const clampX = Math.max(-35, Math.min(35, angleX));
      const clampY = Math.max(-35, Math.min(35, angleY));
      
      botRef.current.style.transform = `translateZ(20px) rotateX(${clampX}deg) rotateY(${clampY}deg) scale(1.15)`;
    };
    
    const handleMouseLeave = () => {
      if (botRef.current && !isOpen) {
        botRef.current.style.transform = `translateZ(0px) rotateX(0deg) rotateY(0deg) scale(1)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const currentInput = input;
    const newMsgs = [...messages, { text: currentInput, isAi: false }];
    setMessages(newMsgs);
    setInput("");
    
    try {
      const response = await fetch('http://localhost:8000/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: currentInput })
      });
      if (!response.ok) throw new Error('API failed');
      const data = await response.json();
      setMessages([...newMsgs, { text: data.answer, isAi: true }]);
    } catch (err) {
      console.error(err);
      setMessages([...newMsgs, { text: "Error: Could not connect to the BlueprintAI backend.", isAi: true }]);
    }
  };

  return (
    <>
      <div className={`bot-window ${isOpen ? 'open' : ''}`}>
        <div className="bot-header">
          <i className="ti ti-robot"></i> BlueprintAI Assistant
        </div>
        <div className="bot-body">
          {messages.map((m, i) => (
            <div key={i} className={`bot-msg ${m.isAi ? 'msg-ai' : 'msg-user'}`}>
              {m.text}
            </div>
          ))}
        </div>
        <div className="bot-input">
          <input 
            type="text" 
            placeholder="Ask a question..." 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button onClick={handleSend}><i className="ti ti-send"></i></button>
        </div>
      </div>
      
      <div className="bot-fab-wrap" onClick={() => {
        setIsOpen(!isOpen);
        if (botRef.current && !isOpen) {
          botRef.current.style.transform = 'translateZ(0px) rotateX(0deg) rotateY(0deg) scale(1)';
        }
      }}>
        <div className="bot-fab-image" ref={botRef}>
          {isOpen ? (
            <div className="bot-fab-close"><i className="ti ti-x"></i></div>
          ) : (
            <img src="/robot.png" alt="3D Robot" />
          )}
        </div>
      </div>
    </>
  );
}
