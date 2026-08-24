import React, { useState } from 'react';
import { BellRing, ShieldAlert, Plus, Check, SlidersHorizontal, Trash2 } from 'lucide-react';
import { AlertRule } from '../types';

interface AlertCenterViewProps {
  alerts: AlertRule[];
  onToggleAlert: (id: string) => void;
  darkMode: boolean;
}

export const AlertCenterView: React.FC<AlertCenterViewProps> = ({
  alerts,
  onToggleAlert,
  darkMode,
}) => {
  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Title Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-slate-100 flex items-center space-x-2">
            <BellRing className="w-6 h-6 text-amber-400" />
            <span>Alert Center & Threshold Rules</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Automated intelligence triggers notifying risk managers via Slack, Webhooks, and Email when risk thresholds break.
          </p>
        </div>
      </div>

      {/* Rules Grid */}
      <div className="space-y-4">
        {alerts.map((alt) => (
          <div
            key={alt.id}
            className={`p-5 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
              darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center space-x-2 text-xs font-mono">
                <span className="text-blue-400 font-bold">{alt.category}</span>
                <span>•</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    alt.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {alt.severity}
                </span>
                <span>•</span>
                <span className="text-slate-400">Triggered {alt.triggerCount} times</span>
              </div>

              <h3 className="font-bold font-mono text-base text-slate-100">{alt.title}</h3>
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800 font-mono text-xs text-slate-300">
                Condition: <span className="text-emerald-400">{alt.condition}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 shrink-0">
              <div className="text-right text-xs font-mono">
                <span className="text-slate-400 block text-[10px]">CHANNELS:</span>
                <span className="text-blue-300">{alt.channels.join(', ')}</span>
              </div>

              <button
                onClick={() => onToggleAlert(alt.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                  alt.isActive
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {alt.isActive ? 'ACTIVE' : 'MUTED'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
