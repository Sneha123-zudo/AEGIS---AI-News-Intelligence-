import React, { useState, useEffect } from 'react';
import { Settings, Shield, Activity, Key, Database, RefreshCw, CheckCircle2 } from 'lucide-react';

interface SettingsViewProps {
  darkMode: boolean;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ darkMode }) => {
  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [checking, setChecking] = useState(false);

  const checkServerHealth = async () => {
    setChecking(true);
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      setHealthStatus(data);
    } catch (e) {
      console.error(e);
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    checkServerHealth();
  }, []);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Title Bar */}
      <div>
        <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-slate-100 flex items-center space-x-2">
          <Settings className="w-6 h-6 text-blue-400" />
          <span>System Architecture & API Status</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Monitor server health, Gemini API configuration, telemetry status, and security audit logs.
        </p>
      </div>

      {/* Server Health Status Card */}
      <div
        className={`p-6 rounded-2xl border space-y-4 ${
          darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <h2 className="font-bold font-mono text-base text-slate-100">Server & Gemini AI Status</h2>
          </div>

          <button
            onClick={checkServerHealth}
            disabled={checking}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-800 hover:bg-slate-800 text-xs font-mono text-slate-300"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${checking ? 'animate-spin' : ''}`} />
            <span>Check Health</span>
          </button>
        </div>

        {healthStatus ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-slate-400 text-[10px] block">SERVER ENGINE</span>
              <span className="text-emerald-400 font-bold text-sm block mt-1">{healthStatus.system}</span>
              <span className="text-[10px] text-slate-500">{healthStatus.status.toUpperCase()}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-slate-400 text-[10px] block">GEMINI API KEY</span>
              <span
                className={`font-bold text-sm block mt-1 ${
                  healthStatus.geminiConfigured ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {healthStatus.geminiConfigured ? 'Configured & Active' : 'Fallback Mode Active'}
              </span>
              <span className="text-[10px] text-slate-500">
                {healthStatus.geminiConfigured ? 'process.env.GEMINI_API_KEY' : 'Managed in Settings > Secrets'}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-slate-400 text-[10px] block">LAST HEALTH PING</span>
              <span className="text-blue-400 font-bold text-xs block mt-1">
                {new Date(healthStatus.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
        ) : (
          <div className="text-xs text-slate-400 font-mono">Checking system status...</div>
        )}
      </div>

      {/* Security Audit Trail */}
      <div
        className={`p-6 rounded-2xl border space-y-3 ${
          darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <h2 className="font-bold font-mono text-sm text-slate-100">Enterprise Audit Log (Recent System Events)</h2>
        <div className="space-y-2 font-mono text-xs text-slate-300">
          <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
            <span>[08:15 UTC] Ingested 1,240 wire articles from Reuters Wire Network</span>
            <span className="text-emerald-400">SUCCESS</span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
            <span>[07:45 UTC] Verified FLOP threshold guidelines via EU AI Office registry</span>
            <span className="text-emerald-400">VERIFIED</span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
            <span>[06:30 UTC] Critical Risk Alert triggered for Red Sea Maritime Corridor</span>
            <span className="text-amber-400">ALERTED</span>
          </div>
        </div>
      </div>
    </div>
  );
};
