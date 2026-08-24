import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Sparkles,
  ArrowRight,
  X,
  Newspaper,
  Layers,
  Network,
  Users,
  CheckCircle2,
  FileText,
  Bot,
  Shield,
} from 'lucide-react';
import { ViewMode, Article, EntityDossier } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveView: (view: ViewMode) => void;
  articles: Article[];
  entities: EntityDossier[];
  onSelectArticle: (article: Article) => void;
  onAskCopilot: (query: string) => void;
  darkMode: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  setActiveView,
  articles,
  entities,
  onSelectArticle,
  onAskCopilot,
  darkMode,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const quickNavItems = [
    { label: 'Executive Dashboard', view: 'dashboard', icon: Shield },
    { label: 'Live News Stream', view: 'feed', icon: Newspaper },
    { label: 'Story Clusters', view: 'clusters', icon: Layers },
    { label: 'Knowledge Graph Explorer', view: 'knowledge-graph', icon: Network },
    { label: 'Entity Dossiers', view: 'entities', icon: Users },
    { label: 'Fact Verification Center', view: 'fact-check', icon: CheckCircle2 },
    { label: 'Executive Intelligence Reports', view: 'reports', icon: FileText },
    { label: 'Aegis AI Copilot', view: 'copilot', icon: Bot },
  ];

  const filteredArticles = query
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.summary.toLowerCase().includes(query.toLowerCase()) ||
          a.source.toLowerCase().includes(query.toLowerCase())
      )
    : articles.slice(0, 3);

  const filteredEntities = query
    ? entities.filter((e) => e.name.toLowerCase().includes(query.toLowerCase()))
    : entities.slice(0, 3);

  const handleAskAI = () => {
    if (!query.trim()) return;
    onAskCopilot(query);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div
        className={`w-full max-w-2xl rounded-2xl shadow-2xl border overflow-hidden ${
          darkMode ? 'bg-[#111111] border-[#262626] text-zinc-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Search Header */}
        <div className="relative border-b flex items-center px-4 py-3 border-[#262626]">
          <Search className="w-5 h-5 text-blue-400 shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAskAI();
              if (e.key === 'Escape') onClose();
            }}
            placeholder="Search news, entities, claims, or type a question for AI..."
            className="w-full bg-transparent border-none text-sm font-medium focus:outline-none placeholder-zinc-500"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-[#1f1f1f] text-zinc-400 hover:text-zinc-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Area */}
        <div className="max-h-[420px] overflow-y-auto p-3 space-y-4 text-xs scrollbar-thin">
          {/* Ask AI Prompt Bar */}
          {query.trim() && (
            <button
              onClick={handleAskAI}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/40 text-blue-300 hover:border-blue-400 transition-all text-left"
            >
              <div className="flex items-center space-x-2.5 truncate">
                <Sparkles className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="truncate">
                  Ask Aegis AI: <strong className="text-white">"{query}"</strong>
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-blue-400 shrink-0" />
            </button>
          )}

          {/* Quick Navigation Section */}
          {!query && (
            <div>
              <div className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                Quick Navigation
              </div>
              <div className="grid grid-cols-2 gap-1.5 mt-1">
                {quickNavItems.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={i}
                      onClick={() => {
                        setActiveView(item.view as ViewMode);
                        onClose();
                      }}
                      className={`flex items-center space-x-2.5 p-2 rounded-lg border text-left transition-all ${
                        darkMode
                          ? 'border-[#262626] bg-[#161616] hover:bg-[#1f1f1f] text-zinc-300'
                          : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-blue-400 shrink-0" />
                      <span className="truncate font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Top Matching Articles */}
          {filteredArticles.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400">
                Intelligence Articles ({filteredArticles.length})
              </div>
              <div className="space-y-1 mt-1">
                {filteredArticles.map((art) => (
                  <button
                    key={art.id}
                    onClick={() => {
                      onSelectArticle(art);
                      onClose();
                    }}
                    className={`w-full text-left p-2.5 rounded-lg border flex items-start justify-between gap-3 transition-colors ${
                      darkMode ? 'border-[#262626] bg-[#161616] hover:bg-[#1f1f1f]' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-zinc-200 line-clamp-1">{art.title}</div>
                      <div className="text-[11px] text-zinc-400 flex items-center space-x-2 mt-0.5">
                        <span className="text-blue-400 font-mono">{art.source}</span>
                        <span>•</span>
                        <span className="uppercase">{art.category}</span>
                      </div>
                    </div>
                    <span
                      className={`px-1.5 py-0.5 text-[9px] font-mono rounded font-bold uppercase shrink-0 ${
                        art.riskLevel === 'CRITICAL'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : art.riskLevel === 'HIGH'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      }`}
                    >
                      {art.riskLevel}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Key Entities */}
          {filteredEntities.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400">
                Entities & Dossiers ({filteredEntities.length})
              </div>
              <div className="grid grid-cols-2 gap-1.5 mt-1">
                {filteredEntities.map((ent) => (
                  <button
                    key={ent.id}
                    onClick={() => {
                      setActiveView('entities');
                      onClose();
                    }}
                    className={`p-2 rounded-lg border text-left transition-colors ${
                      darkMode ? 'border-[#262626] bg-[#161616] hover:bg-[#1f1f1f]' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-semibold text-zinc-200 truncate">{ent.name}</div>
                    <div className="text-[10px] text-zinc-400 font-mono">{ent.category}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Command Palette Footer */}
        <div
          className={`px-4 py-2 text-[10px] font-mono border-t flex items-center justify-between text-zinc-500 ${
            darkMode ? 'bg-[#0A0A0A] border-[#262626]' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <span>Use <strong>↑ ↓</strong> to navigate, <strong>Esc</strong> to close</span>
          <span>Aegis Intelligence v3.4</span>
        </div>
      </div>
    </div>
  );
};
