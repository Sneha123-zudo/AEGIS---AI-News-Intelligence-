import React from 'react';
import {
  LayoutDashboard,
  Newspaper,
  Layers,
  Network,
  Users,
  Database,
  BarChart3,
  CheckCircle2,
  FileText,
  Bot,
  BellRing,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Flame,
} from 'lucide-react';
import { ViewMode } from '../types';

interface SidebarProps {
  activeView: ViewMode;
  setActiveView: (view: ViewMode) => void;
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
  darkMode: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  setActiveView,
  collapsed,
  setCollapsed,
  darkMode,
}) => {
  const navGroups = [
    {
      title: 'INTELLIGENCE DESK',
      items: [
        { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard, badge: null },
        { id: 'feed', label: 'Live News Stream', icon: Newspaper, badge: '42k' },
        { id: 'clusters', label: 'Story Clusters', icon: Layers, badge: '3 Hot' },
        { id: 'fact-check', label: 'Fact Verification', icon: CheckCircle2, badge: 'AI Verified' },
      ],
    },
    {
      title: 'NETWORKS & GRAPH',
      items: [
        { id: 'knowledge-graph', label: 'Knowledge Graph', icon: Network, badge: null },
        { id: 'entities', label: 'Entity Dossiers', icon: Users, badge: null },
        { id: 'sources', label: 'Source Directory', icon: Database, badge: '8 Tier-1' },
      ],
    },
    {
      title: 'ANALYTICS & REPORTS',
      items: [
        { id: 'analytics', label: 'Trend & Sentiment', icon: BarChart3, badge: null },
        { id: 'reports', label: 'Executive Reports', icon: FileText, badge: 'Daily' },
        { id: 'copilot', label: 'Aegis AI Copilot', icon: Bot, badge: 'Live' },
        { id: 'alerts', label: 'Alert Watchlists', icon: BellRing, badge: '3 Active' },
      ],
    },
    {
      title: 'OPERATIONS',
      items: [{ id: 'settings', label: 'System & API Status', icon: Settings, badge: null }],
    },
  ];

  return (
    <aside
      className={`fixed left-0 top-[77px] bottom-0 z-20 transition-all duration-300 border-r flex flex-col justify-between ${
        collapsed ? 'w-16' : 'w-60'
      } ${
        darkMode ? 'bg-[#0E0E0E] border-[#262626] text-zinc-300' : 'bg-slate-50/95 border-slate-200 text-slate-700'
      }`}
    >
      {/* Top Nav Items */}
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-5 scrollbar-thin">
        {navGroups.map((group, idx) => (
          <div key={idx} className="space-y-1">
            {!collapsed && (
              <div className="px-2 py-1 text-[10px] font-mono font-bold tracking-wider text-zinc-500 uppercase">
                {group.title}
              </div>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as ViewMode)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? darkMode
                        ? 'bg-blue-600/20 text-blue-400 font-semibold border border-blue-500/30'
                        : 'bg-blue-50 text-blue-600 font-semibold border border-blue-200'
                      : darkMode
                      ? 'hover:bg-[#1c1c1c] text-zinc-400 hover:text-zinc-200'
                      : 'hover:bg-slate-200/60 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-500' : 'text-zinc-500'}`} />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!collapsed && item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 font-mono rounded-full shrink-0 ${
                        isActive
                          ? 'bg-blue-500/20 text-blue-300'
                          : darkMode
                          ? 'bg-[#1a1a1a] text-zinc-400 border border-[#262626]'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer Collapse Button & System Health */}
      <div className={`p-2 border-t ${darkMode ? 'border-[#262626] bg-[#0A0A0A]' : 'border-slate-200 bg-slate-100/50'}`}>
        {!collapsed && (
          <div className="mb-2 p-2 rounded-lg bg-blue-950/40 border border-blue-800/40 flex items-center space-x-2 text-[11px] font-mono text-blue-300">
            <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0 animate-pulse" />
            <div className="truncate">
              <div className="font-semibold text-zinc-200">AI Engine Online</div>
              <div className="text-[10px] text-zinc-400">Gemini 3.6 Flash Active</div>
            </div>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`w-full flex items-center justify-center p-2 rounded-lg border text-xs transition-colors ${
            darkMode ? 'border-[#262626] hover:bg-[#1c1c1c] text-zinc-400' : 'border-slate-200 hover:bg-slate-200 text-slate-600'
          }`}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
};
