import React, { useState, useEffect } from 'react';
import {
  Search,
  Command,
  Shield,
  Bell,
  Sparkles,
  Sun,
  Moon,
  TrendingUp,
  AlertTriangle,
  Globe,
  ChevronDown,
  Activity,
  Layers,
} from 'lucide-react';
import { ViewMode } from '../types';

interface HeaderProps {
  activeView: ViewMode;
  setActiveView: (view: ViewMode) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  openCommandPalette: () => void;
  openCopilot: () => void;
  criticalAlertCount: number;
  workspace: string;
  setWorkspace: (ws: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  darkMode,
  setDarkMode,
  openCommandPalette,
  openCopilot,
  criticalAlertCount,
  workspace,
  setWorkspace,
}) => {
  const [workspaceOpen, setWorkspaceOpen] = useState(false);

  const workspaces = [
    { id: 'global-macro', label: 'Global Macro & Geopolitics' },
    { id: 'tech-ai', label: 'Tech Infrastructure & AI Regulation' },
    { id: 'defense-cyber', label: 'Defense & Cyber Security' },
    { id: 'energy-commodities', label: 'Energy & Maritime Logistics' },
  ];

  // Keyboard shortcut listener for Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openCommandPalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openCommandPalette]);

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors ${
        darkMode
          ? 'bg-[#0A0A0A]/95 border-[#262626] text-zinc-100 backdrop-blur-md'
          : 'bg-white/90 border-slate-200 text-slate-900 backdrop-blur-md'
      }`}
    >
      {/* Top Intelligence Ticker Bar */}
      <div
        className={`px-4 py-1 text-xs border-b flex items-center justify-between font-mono ${
          darkMode ? 'bg-[#111111] border-[#262626] text-zinc-400' : 'bg-slate-100 border-slate-200 text-slate-600'
        }`}
      >
        <div className="flex items-center space-x-4 overflow-hidden">
          <span className="flex items-center space-x-1 font-bold text-red-500 uppercase tracking-wider shrink-0">
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
            <span>BREAKING INTELLIGENCE</span>
          </span>
          <div className="truncate space-x-3 text-xs">
            <span className="text-zinc-200 font-semibold">[CRITICAL]</span>
            <span>Red Sea Freight Spot Rates Jump 18% Following Maritime Interdictions</span>
            <span className="opacity-40">•</span>
            <span className="text-amber-400 font-semibold">[HIGH RISK]</span>
            <span>EU AI Office Registers FLOP Threshold Compliance Mandates</span>
            <span className="opacity-40">•</span>
            <span className="text-emerald-400 font-semibold">[VERIFIED]</span>
            <span>TSMC Capex Expands $18B for Sovereign Cloud Demand</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-4 shrink-0 pl-4 border-l border-[#262626]">
          <span className="flex items-center space-x-1.5 text-zinc-300">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>Consensus: 98.4% Verified</span>
          </span>
          <span className="text-zinc-300">Processed: 42,850/24h</span>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="px-4 py-2.5 flex items-center justify-between gap-4">
        {/* Left Brand & Workspace */}
        <div className="flex items-center space-x-4 shrink-0">
          <div
            onClick={() => setActiveView('dashboard')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="p-1.5 rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-bold tracking-tight text-base font-mono">AEGIS</span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 font-mono font-semibold border border-blue-500/20">
                  AI INTEL
                </span>
              </div>
            </div>
          </div>

          <div className="h-5 w-px bg-[#262626] hidden sm:block"></div>

          {/* Workspace Dropdown */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setWorkspaceOpen(!workspaceOpen)}
              className={`flex items-center space-x-2 text-xs font-medium px-2.5 py-1.5 rounded-md border transition-all ${
                darkMode
                  ? 'bg-[#111111] border-[#262626] hover:border-zinc-700 text-zinc-300'
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              <span className="max-w-[180px] truncate">{workspace}</span>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
            </button>

            {workspaceOpen && (
              <div
                className={`absolute top-full left-0 mt-1.5 w-64 rounded-lg shadow-2xl border py-1 z-50 ${
                  darkMode ? 'bg-[#111111] border-[#262626] text-zinc-200' : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <div className="px-3 py-1.5 text-[10px] font-mono font-semibold uppercase text-zinc-400 tracking-wider">
                  Select Intelligence Desk
                </div>
                {workspaces.map((ws) => (
                  <button
                    key={ws.id}
                    onClick={() => {
                      setWorkspace(ws.label);
                      setWorkspaceOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs hover:bg-blue-600/10 hover:text-blue-400 transition-colors ${
                      workspace === ws.label ? 'font-semibold text-blue-400 bg-blue-500/5' : ''
                    }`}
                  >
                    {ws.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Middle Command Search Input */}
        <div className="flex-1 max-w-xl mx-auto">
          <button
            onClick={openCommandPalette}
            className={`w-full flex items-center justify-between px-3.5 py-1.5 rounded-lg border text-xs transition-all ${
              darkMode
                ? 'bg-[#111111] border-[#262626] text-zinc-400 hover:border-zinc-700 hover:bg-[#161616]'
                : 'bg-slate-100 border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div className="flex items-center space-x-2 truncate">
              <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span className="truncate">Search stories, entities, claims, source bias, or ask AI...</span>
            </div>
            <div className="flex items-center space-x-1 shrink-0 ml-2">
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-800 text-slate-400 border border-slate-700">
                ⌘K
              </kbd>
            </div>
          </button>
        </div>

        {/* Right Quick Actions */}
        <div className="flex items-center space-x-2 shrink-0">
          {/* AI Copilot Button */}
          <button
            onClick={openCopilot}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 transition-all active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Aegis AI Copilot</span>
          </button>

          {/* Notifications Alert Bell */}
          <button
            onClick={() => setActiveView('alerts')}
            className={`relative p-2 rounded-lg border transition-colors ${
              darkMode ? 'bg-[#111111] border-[#262626] hover:bg-[#1c1c1c]' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
            }`}
            title="Active Intelligence Alerts"
          >
            <Bell className="w-4 h-4 text-zinc-400" />
            {criticalAlertCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {criticalAlertCount}
              </span>
            )}
          </button>

          {/* Dark / Light Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg border transition-colors ${
              darkMode ? 'bg-[#111111] border-[#262626] hover:bg-[#1c1c1c] text-amber-400' : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
            }`}
            title="Toggle Visual Theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
