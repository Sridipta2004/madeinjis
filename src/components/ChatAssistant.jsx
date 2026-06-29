import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'assistant',
    content: "Hello! I'm your CreAI assistant. Ask me about lease clauses, market trends, ROI calculations, or vacancy risk for your portfolio.",
    timestamp: new Date(),
  },
];

const AI_RESPONSES = [
  "Based on current market data, office vacancy in the CBD is trending at 8.2%, which is below the 5-year average. This suggests stable rental income potential.",
  "The escalation clause in your lease allows for a 3% annual increase. Compared to CPI trends, this is favorable for the landlord.",
  "I'd recommend reviewing the termination clause — it has a 90-day notice period which is shorter than the market standard of 120 days.",
  "Your portfolio's blended rental yield of 6.4% outperforms the regional average of 5.8%. The industrial assets are driving most of this premium.",
  "Vacancy risk for Harbor Plaza is elevated due to two upcoming lease expirations in Q3. Consider proactive tenant retention strategies.",
];

export default function ChatAssistant() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = {
        id: Date.now() + 1,
        role: 'assistant',
        content: AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)],
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, reply]);
      setTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const formatTime = (date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="card flex h-[600px] flex-col overflow-hidden !p-0">
      <div className="border-b border-gray-200 bg-navy-800 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">CreAI Assistant</p>
            <p className="text-xs text-green-300">Online — Real-time</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-6 custom-scrollbar">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                msg.role === 'user' ? 'bg-navy-100' : 'bg-accent-green/10'
              }`}
            >
              {msg.role === 'user' ? (
                <User className="h-4 w-4 text-navy-700" />
              ) : (
                <Bot className="h-4 w-4 text-accent-green" />
              )}
            </div>
            <div className={`max-w-[75%] ${msg.role === 'user' ? 'text-right' : ''}`}>
              <div
                className={`inline-block rounded-2xl px-4 py-2.5 text-sm ${
                  msg.role === 'user'
                    ? 'rounded-tr-sm bg-navy-800 text-white'
                    : 'rounded-tl-sm bg-gray-100 text-navy-800'
                }`}
              >
                {msg.content}
              </div>
              <p className="mt-1 text-xs text-gray-400">{formatTime(msg.timestamp)}</p>
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-green/10">
              <Bot className="h-4 w-4 text-accent-green" />
            </div>
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-gray-100 px-4 py-3">
              <span className="typing-dot h-2 w-2 rounded-full bg-gray-400" />
              <span className="typing-dot h-2 w-2 rounded-full bg-gray-400" />
              <span className="typing-dot h-2 w-2 rounded-full bg-gray-400" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={sendMessage} className="border-t border-gray-200 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about leases, markets, or portfolio metrics..."
            className="input-field flex-1"
          />
          <button type="submit" className="btn-primary !px-4" disabled={!input.trim() || typing}>
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
