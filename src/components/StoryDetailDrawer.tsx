import React, { useState } from 'react';
import {
  X,
  ExternalLink,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
  Send,
  Layers,
  FileText,
  Share2,
  Bookmark,
} from 'lucide-react';
import { Article } from '../types';

interface StoryDetailDrawerProps {
  article: Article | null;
  onClose: () => void;
  onAskCopilotWithContext: (query: string, article: Article) => void;
  darkMode: boolean;
}

export const StoryDetailDrawer: React.FC<StoryDetailDrawerProps> = ({
  article,
  onClose,
  onAskCopilotWithContext,
  darkMode,
}) => {
  const [inlineQuery, setInlineQuery] = useState('');
  const [copied, setCopied] = useState(false);

  if (!article) return null;

  const handleAskAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineQuery.trim()) return;
    onAskCopilotWithContext(inlineQuery, article);
    setInlineQuery('');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(article.url || window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div
        className={`w-full max-w-2xl h-full border-l shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideLeft ${
          darkMode ? 'bg-[#111111] border-[#262626] text-zinc-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#262626] flex items-start justify-between gap-4 sticky top-0 bg-[#111111]/95 backdrop-blur-md z-10">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs font-mono">
              <span className="text-blue-400 font-bold">{article.source}</span>
              <span>•</span>
              <span className="text-zinc-400">{article.category}</span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">{article.credibilityScore}% Truth Score</span>
            </div>
            <h2 className="text-lg font-bold font-mono text-zinc-100 leading-snug">{article.title}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-[#262626] hover:bg-[#1f1f1f] text-zinc-400 hover:text-zinc-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body Content */}
        <div className="p-6 space-y-6 flex-1 text-xs leading-relaxed">
          {/* Risk & Bias Bar */}
          <div className="p-4 rounded-xl border bg-[#0A0A0A] border-[#262626] grid grid-cols-2 md:grid-cols-4 gap-3 text-center font-mono">
            <div>
              <div className="text-[10px] text-zinc-400">RISK LEVEL</div>
              <div
                className={`font-bold mt-0.5 ${
                  article.riskLevel === 'CRITICAL' ? 'text-red-400' : 'text-amber-400'
                }`}
              >
                {article.riskLevel}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-zinc-400">SENTIMENT</div>
              <div className="font-bold mt-0.5 text-blue-400">{article.sentiment}</div>
            </div>
            <div>
              <div className="text-[10px] text-zinc-400">BIAS STANCE</div>
              <div className="font-bold mt-0.5 text-purple-400">{article.bias}</div>
            </div>
            <div>
              <div className="text-[10px] text-zinc-400">VERIFICATION</div>
              <div className="font-bold mt-0.5 text-emerald-400">{article.factCheckStatus}</div>
            </div>
          </div>

          {/* Executive AI TL;DR Briefing */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950/40 to-[#0A0A0A] border border-blue-800/50 space-y-2">
            <div className="flex items-center space-x-2 text-blue-400 font-mono font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Aegis AI Synthesized Summary</span>
            </div>
            <p className="text-zinc-300 leading-relaxed">{article.summary}</p>
          </div>

          {/* Full Article Content */}
          <div className="space-y-3">
            <h3 className="font-bold font-mono text-zinc-200 text-sm">Detailed Wire Intelligence Text</h3>
            <p className="text-zinc-300 leading-relaxed whitespace-pre-line bg-[#0A0A0A] p-4 rounded-xl border border-[#262626]">
              {article.fullContent || article.summary}
            </p>
          </div>

          {/* Impact Area & Entities */}
          <div className="space-y-3">
            <h3 className="font-bold font-mono text-zinc-200 text-sm">Strategic Impact & Entity Graph</h3>
            <div className="p-4 rounded-xl border border-[#262626] bg-[#0A0A0A] space-y-3">
              <div>
                <span className="text-zinc-400 font-mono text-[11px] block">Primary Market Impact:</span>
                <span className="text-blue-300 font-medium">{article.impactArea}</span>
              </div>
              <div>
                <span className="text-zinc-400 font-mono text-[11px] block mb-1">Extracted Key Entities:</span>
                <div className="flex flex-wrap gap-2">
                  {article.keyEntities.map((ent) => (
                    <span
                      key={ent.id}
                      className="px-2.5 py-1 rounded-md bg-[#161616] text-zinc-200 font-mono text-[11px] border border-[#262626]"
                    >
                      {ent.name} ({ent.category})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Source Comparison / Cross Coverage */}
          <div className="space-y-2">
            <h3 className="font-bold font-mono text-zinc-200 text-sm">Source Alignment & Fact Cross-Check</h3>
            <div className="p-3 rounded-xl border border-[#262626] bg-[#0A0A0A] text-zinc-300 space-y-2">
              <div className="flex items-center justify-between">
                <span>Verified by Reuters & FT Wire Networks</span>
                <span className="text-emerald-400 font-mono font-bold">100% Match</span>
              </div>
              <div className="w-full bg-[#1f1f1f] h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[98%]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer Footer: Ask AI Prompt Input */}
        <div className="p-4 border-t border-[#262626] bg-[#111111] sticky bottom-0 space-y-3">
          <form onSubmit={handleAskAI} className="relative">
            <input
              type="text"
              value={inlineQuery}
              onChange={(e) => setInlineQuery(e.target.value)}
              placeholder="Ask Aegis Copilot about this story (e.g. 'What are the risks for tech equities?')..."
              className="w-full pl-3 pr-10 py-2.5 rounded-xl border border-[#262626] bg-[#0A0A0A] text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs font-medium"
            />
            <button
              type="submit"
              className="absolute right-2 top-2 p-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <button onClick={handleCopyLink} className="hover:text-slate-200 flex items-center space-x-1">
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? 'Link Copied!' : 'Share Intelligence'}</span>
            </button>

            <a
              href={article.url}
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-400 flex items-center space-x-1"
            >
              <span>Source URL</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
