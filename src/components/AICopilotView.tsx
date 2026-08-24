import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, User, Shield, CheckCircle2, RefreshCw, Copy, Check } from 'lucide-react';
import { CopilotMessage, Article } from '../types';

interface AICopilotViewProps {
  messages: CopilotMessage[];
  onSendMessage: (text: string) => void;
  articles: Article[];
  darkMode: boolean;
}

export const AICopilotView: React.FC<AICopilotViewProps> = ({
  messages,
  onSendMessage,
  articles,
  darkMode,
}) => {
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const promptChips = [
    'Summarize EU AI Act compliance risks for enterprise LLM developers',
    'Compare Red Sea supply chain impact across logistics & oil transport',
    'What are the key entities connected to TSMC 2nm packaging expansion?',
    'Synthesize daily geopolitical threat index for European operations',
  ];

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col justify-between animate-fadeIn pb-4">
      {/* Copilot Header */}
      <div
        className={`p-4 rounded-2xl border flex items-center justify-between shadow-sm shrink-0 mb-4 ${
          darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-bold font-mono text-base text-slate-100">Aegis AI Copilot Analyst</h1>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono font-bold border border-emerald-500/20">
                Gemini 3.6 Flash Server Active
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Conversational intelligence engine connected to 42,850+ real-time news articles.
            </p>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-3xl ${
              msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white font-mono text-xs shadow-md ${
                msg.sender === 'user' ? 'bg-indigo-600' : 'bg-blue-600'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Bubble */}
            <div
              className={`p-4 rounded-2xl border text-xs leading-relaxed space-y-2 ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white border-blue-500'
                  : darkMode
                  ? 'bg-slate-900/90 border-slate-800 text-slate-200'
                  : 'bg-white border-slate-200 text-slate-800 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono opacity-70 mb-1">
                <span>{msg.sender === 'user' ? 'You' : 'Aegis Intelligence Analyst'}</span>
                <span>{msg.timestamp}</span>
              </div>

              <div className="whitespace-pre-line font-sans">{msg.text}</div>

              {msg.sender === 'assistant' && (
                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>Confidence Score: {msg.confidence || 98}%</span>
                  <button
                    onClick={() => handleCopy(msg.id, msg.text)}
                    className="hover:text-blue-400 flex items-center space-x-1"
                  >
                    {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompt Chips & Input Bar */}
      <div className="shrink-0 space-y-3 pt-3 border-t border-slate-800/80 mt-2">
        {/* Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto py-1 scrollbar-none text-[11px] font-mono">
          <span className="text-slate-500 shrink-0">Prompts:</span>
          {promptChips.map((chip, i) => (
            <button
              key={i}
              onClick={() => onSendMessage(chip)}
              className={`px-3 py-1 rounded-full border whitespace-nowrap transition-all shrink-0 ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-blue-500 hover:text-blue-400'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask Aegis AI about any story, threat vector, entity, or market impact..."
            className={`w-full pl-4 pr-12 py-3 rounded-2xl border text-xs font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 ${
              darkMode ? 'bg-slate-900 border-slate-800 text-slate-200 placeholder-slate-500' : 'bg-white border-slate-200 text-slate-800'
            }`}
          />
          <button
            type="submit"
            className="absolute right-2 top-2 p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
