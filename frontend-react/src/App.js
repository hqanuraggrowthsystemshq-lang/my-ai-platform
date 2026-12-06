import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! Your AI website is live. Type anything below to get started.' }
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
      const response = await axios.post('https://onrender.com', {
        text: currentInput
      });
      const aiReply = response.data.reply || response.data.response || JSON.stringify(response.data);
      setMessages((prev) => [...prev, { sender: 'ai', text: aiReply }]);
    } catch (error) {
      setMessages((prev) => [...prev, { sender: 'ai', text: 'Server is waking up, please wait 30 seconds and try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '750px', margin: '40px auto', fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1 style={{ color: '#0f172a', marginBottom: '5px' }}>Enterprise AI Platform</h1>
        <small style={{ color: '#94a3b8' }}>24/7 Intelligent AI Assistant & Business Automation Cloud</small>
      </div>

      <div style={{ border: '1px solid #cbd5e1', borderRadius: '10px', height: '400px', overflowY: 'auto', padding: '15px', backgroundColor: '#f8fafc', marginBottom: '15px' }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ marginBottom: '12px', textAlign: msg.sender === 'user' ? 'right' : 'left' }}>
            <span style={{ display: 'inline-block', padding: '10px 14px', borderRadius: '8px', backgroundColor: msg.sender === 'user' ? '#2563eb' : '#e2e8f0', color: msg.sender === 'user' ? '#ffffff' : '#0f172a', maxWidth: '80%' }}>
              <strong>{msg.sender === 'user' ? 'You: ' : '🤖 AI: '}</strong>
              {msg.text}
            </span>
          </div>
        ))}
        {loading && <div style={{ color: '#64748b', fontStyle: 'italic' }}>🤖 AI is thinking...</div>}
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask AI anything..."
          style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '16px' }}
        />
        <button
          onClick={handleSend}
          disabled={loading}
          style={{ padding: '12px 24px', borderRadius: '8px', border: 'none', backgroundColor: '#2563eb', color: 'white', fontSize: '16px', cursor: 'pointer' }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;
