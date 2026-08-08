import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, BookOpen, Globe, Activity, RefreshCw } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AskEarthAI: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Greetings. I am EARTH//PULSE AI — grounded on live planetary telemetry, peer-reviewed research papers, verified news feeds, and citizen field observations. Ask me any query regarding regional climate, air quality, hydrology, or biodiversity.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const presets = [
    'Summarize current Air Quality trends across India and South Asia',
    'What are recent research findings on mangrove ecosystem restoration?',
    'Explain active wildfire alerts and forest loss in Brazil',
    'What verified citizen observations exist for water pollution?',
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ask-earth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: textToSend }),
      });

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.answer || 'I could not retrieve grounded data for this request.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: 'Telemetry service temporarily unavailable. Please retry shortly.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 h-[calc(100vh-6rem)] flex flex-col">
      
      {/* Header */}
      <div className="p-5 rounded-2xl bg-[#11141c] border border-slate-800 shadow-xl flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-md">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-mono text-slate-100 flex items-center gap-2">
              <span>ASK EARTH AI</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                GEMINI GROUNDED
              </span>
            </h2>
            <div className="text-xs font-mono text-slate-400">
              RAG intelligence connected to platform research papers & sensors
            </div>
          </div>
        </div>
      </div>

      {/* Preset Query Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-shrink-0 scrollbar-none">
        {presets.map((preset) => (
          <button
            key={preset}
            onClick={() => handleSend(preset)}
            className="px-3 py-1.5 rounded-lg bg-[#11141c] border border-slate-800 hover:border-emerald-500/50 text-slate-300 text-xs font-mono whitespace-nowrap transition-colors"
          >
            {preset}
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="flex-1 bg-[#11141c] border border-slate-800 rounded-2xl p-6 overflow-y-auto space-y-4 shadow-2xl">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-3xl ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-mono ${
                msg.sender === 'user'
                  ? 'bg-emerald-500 text-slate-950 font-bold'
                  : 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`p-4 rounded-xl font-sans text-xs sm:text-sm leading-relaxed space-y-2 ${
                msg.sender === 'user'
                  ? 'bg-emerald-500/15 text-emerald-100 border border-emerald-500/30'
                  : 'bg-slate-950 text-slate-200 border border-slate-800'
              }`}
            >
              <div className="whitespace-pre-line">{msg.text}</div>
              <div className="text-[10px] font-mono text-slate-500 text-right">{msg.timestamp}</div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-slate-950 p-3 rounded-xl border border-slate-800 w-fit">
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span>Querying Earth Telemetry & Research Database...</span>
          </div>
        )}
      </div>

      {/* Input Form Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2 flex-shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Earth AI about climate metrics, research papers, AQI or regional trends..."
          className="flex-1 p-3.5 rounded-xl bg-[#11141c] border border-slate-800 text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 shadow-lg"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="p-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold disabled:opacity-50 transition-colors shadow-lg"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
