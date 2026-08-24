import React from 'react';
import { Database, ShieldCheck, Globe, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';
import { MediaSourceProfile } from '../types';

interface SourceDirectoryViewProps {
  sources: MediaSourceProfile[];
  darkMode: boolean;
}

export const SourceDirectoryView: React.FC<SourceDirectoryViewProps> = ({
  sources,
  darkMode,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Title Bar */}
      <div>
        <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-slate-100 flex items-center space-x-2">
          <Database className="w-6 h-6 text-blue-400" />
          <span>Trusted Media Source Directory & Bias Index</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Evaluating 8 Tier-1 wire services and specialist publications on factual accuracy, ownership transparency, and political stance.
        </p>
      </div>

      {/* Sources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sources.map((src) => (
          <div
            key={src.id}
            className={`p-5 rounded-2xl border transition-all space-y-4 ${
              darkMode ? 'bg-slate-900/90 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            {/* Source Header */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono text-blue-400 uppercase font-bold">{src.country}</span>
                <h3 className="font-bold font-mono text-base text-slate-100">{src.name}</h3>
                <div className="text-xs text-slate-400 font-mono mt-0.5">{src.ownership}</div>
              </div>

              <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold">
                {src.tier}
              </span>
            </div>

            {/* Credibility & Accuracy Bar */}
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-[11px]">CREDIBILITY SCORE</span>
                <span className="font-bold text-emerald-400">{src.credibilityScore} / 100</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full" style={{ width: `${src.credibilityScore}%` }}></div>
              </div>

              <div className="flex items-center justify-between text-[11px] pt-1">
                <span className="text-slate-400">FACTUAL ACCURACY RATE</span>
                <span className="font-bold text-slate-200">{src.factualAccuracyRate}%</span>
              </div>
            </div>

            {/* Bias Spectrum Position */}
            <div className="space-y-1 font-mono text-xs">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>POLITICAL STANCE</span>
                <span className="text-blue-400 font-bold">
                  {src.biasScore < -10 ? 'Left Stance' : src.biasScore > 10 ? 'Right Stance' : 'Center / Neutral'}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 relative overflow-hidden">
                <div
                  className="absolute top-0 bottom-0 w-3 bg-blue-500 rounded-full shadow"
                  style={{ left: `${((src.biasScore + 100) / 200) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Daily Ingestion Volume */}
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-t border-slate-800 pt-3">
              <span>Daily Ingested Volume:</span>
              <strong className="text-slate-200">{src.dailyArticleVolume} articles/24h</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
