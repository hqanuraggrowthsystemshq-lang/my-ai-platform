import React, { useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! Your AI website is live. Type anything below to test.' }

  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: currentInput }),
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { sender: 'ai', text: data.reply }]);

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: '❌ Error: Could not connect to the backend server.' }

      ]);
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'Segoe UI, sans-serif' }}>
      <div style={{ width: '100%', maxWidth: '700px', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '85vh' }}>
        
        {/* Website Header */}
        <div style={{ backgroundColor: '#1e293b', color: '#fff', padding: '18px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '20px' }}>🚀 Enterprise AI Platform</h2>
            <small style={{ color: '#94a3b8' }}>Frontend: React | Backend: Java Spring Boot | AI: Python FastAPI</small>
          </div>
          <span style={{ backgroundColor: '#22c55e', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>● Live</span>
        </div>

        {/* Chat Area */}
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {messages.map((msg, index) => (
            <div key={index} style={{
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: msg.sender === 'user' ? '#2563eb' : '#f1f5f9',
              color: msg.sender === 'user' ? '#fff' : '#0f172a',
              padding: '12px 16px',
              borderRadius: '14px',
              maxWidth: '75%',
              lineHeight: '1.5',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
            }}>
              <strong>{msg.sender === 'user' ? 'आप: ' : '🤖 AI: '}</strong>
              {msg.text}
            </div>
          ))}
          {loading && <div style={{ color: '#64748b', fontStyle: 'italic' }}>🤖 Java और Python से जवाब आ रहा है...</div>}
        </div>

        {/* Input Box */}
        <div style={{ padding: '16px', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '10px', backgroundColor: '#f8fafc' }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your question or message here and press Enter..."
            style={{ flex: 1, padding: '12px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '15px', outline: 'none' }}
          />
          <button
            onClick={handleSend}
            disabled={loading}
            style={{ backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            {loading ? 'Sending...' : 'Send'}

          </button>
        </div>

      </div>
    </div>
  );
}

export default App;