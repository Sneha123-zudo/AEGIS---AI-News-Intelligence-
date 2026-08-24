import React from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  TrendingUp,
  Activity,
  ArrowUpRight,
  Sparkles,
  Layers,
  Globe2,
  FileSpreadsheet,
  AlertOctagon,
  Clock,
  Eye,
  ExternalLink,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Article, StoryCluster, ViewMode } from '../types';

interface DashboardViewProps {
  articles: Article[];
  clusters: StoryCluster[];
  setActiveView: (view: ViewMode) => void;
  onSelectArticle: (article: Article) => void;
  onGenerateBrief: () => void;
  darkMode: boolean;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  articles,
  clusters,
  setActiveView,
  onSelectArticle,
  onGenerateBrief,
  darkMode,
}) => {
  // Chart Data Preparation
  const volumeData = [
    { time: '00:00', articles: 1200, credibility: 98 },
    { time: '04:00', articles: 2100, credibility: 97 },
    { time: '08:00', articles: 4800, credibility: 99 },
    { time: '12:00', articles: 6200, credibility: 98 },
    { time: '16:00', articles: 5100, credibility: 96 },
    { time: '20:00', articles: 3400, credibility: 97 },
  ];

  const biasData = [
    { name: 'Center', value: 48, color: '#3b82f6' },
    { name: 'Center-Left', value: 24, color: '#06b6d4' },
    { name: 'Center-Right', value: 18, color: '#8b5cf6' },
    { name: 'Left / Right Stance', value: 10, color: '#f59e0b' },
  ];

  const regionalRisks = [
    { region: 'Middle East & Red Sea Corridor', level: 'CRITICAL', score: 92, trend: '+14% Risk' },
    { region: 'Western Europe (Brussels/EU)', level: 'HIGH', score: 78, trend: '+8% Compliance' },
    { region: 'East Asia (Taiwan/TSMC)', level: 'MEDIUM', score: 64, trend: 'Stable' },
    { region: 'North America (US Washington)', level: 'HIGH', score: 72, trend: '+5% Antitrust' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Executive Welcome & AI Brief Generator Callout */}
      <div
        className={`p-5 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl ${
          darkMode
            ? 'bg-gradient-to-r from-[#111111] via-blue-950/30 to-[#111111] border-[#262626]'
            : 'bg-gradient-to-r from-blue-50 via-indigo-50 to-white border-blue-200'
        }`}
      >
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-mono text-blue-400 font-semibold uppercase tracking-wider">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Aegis Real-Time Intelligence Engine Active</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-zinc-100">
            Executive Intelligence Overview
          </h1>
          <p className="text-xs text-zinc-400 max-w-2xl">
            Continuously ingesting 42,850+ sources per day. Cross-verifying claims, quantifying market impact, and mapping political bias.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={onGenerateBrief}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Executive AI Brief</span>
          </button>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Ingested Articles */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            darkMode ? 'bg-[#111111] border-[#262626]' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono">
            <span>24H INGESTION VOLUME</span>
            <Activity className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold font-mono mt-2 text-zinc-100">42,850</div>
          <div className="flex items-center space-x-1 text-[11px] text-emerald-400 font-mono mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+18.4% vs 7-day baseline</span>
          </div>
        </div>

        {/* Metric 2: Truth Consensus */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            darkMode ? 'bg-[#111111] border-[#262626]' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono">
            <span>VERIFIED FACT CONSENSUS</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono mt-2 text-zinc-100">98.4%</div>
          <div className="text-[11px] text-zinc-400 font-mono mt-1">3 Disinformation Flags Neutralized</div>
        </div>

        {/* Metric 3: Active Critical Risks */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            darkMode ? 'bg-[#111111] border-[#262626]' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono">
            <span>CRITICAL RISK THREATS</span>
            <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
          </div>
          <div className="text-2xl font-bold font-mono mt-2 text-red-400">3 Active</div>
          <div className="text-[11px] text-amber-400 font-mono mt-1">Red Sea Shipping, EU AI Mandate</div>
        </div>

        {/* Metric 4: Market Sentiment */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            darkMode ? 'bg-[#111111] border-[#262626]' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between text-zinc-400 text-xs font-mono">
            <span>MACRO SENTIMENT INDEX</span>
            <TrendingUp className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono mt-2 text-zinc-100">-0.14</div>
          <div className="text-[11px] text-zinc-400 font-mono mt-1">Slight Bearish Bias (Supply Lines)</div>
        </div>
      </div>

      {/* Main Grid Section: Charts & Live Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Charts & Story Clusters */}
        <div className="lg:col-span-2 space-y-6">
          {/* Chart 1: Ingestion Volume & Credibility Stream */}
          <div
            className={`p-5 rounded-2xl border ${
              darkMode ? 'bg-[#111111] border-[#262626]' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-sm font-mono text-zinc-100">
                  Global Coverage Velocity & Credibility Index
                </h3>
                <p className="text-xs text-zinc-400">24-hour article frequency across tier-1 wire services</p>
              </div>
              <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20">
                Live Stream
              </span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={volumeData}>
                  <defs>
                    <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#71717a" fontSize={11} />
                  <YAxis stroke="#71717a" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: darkMode ? '#111111' : '#ffffff',
                      borderColor: '#262626',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="articles"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#volGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Hot Story Clusters Section */}
          <div
            className={`p-5 rounded-2xl border ${
              darkMode ? 'bg-[#111111] border-[#262626]' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Layers className="w-4 h-4 text-blue-400" />
                <h3 className="font-bold text-sm font-mono text-zinc-100">
                  Active Intelligence Story Clusters
                </h3>
              </div>
              <button
                onClick={() => setActiveView('clusters')}
                className="text-xs text-blue-400 hover:underline font-mono flex items-center space-x-1"
              >
                <span>View All Clusters</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {clusters.map((cls) => (
                <div
                  key={cls.id}
                  onClick={() => setActiveView('clusters')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    darkMode
                      ? 'bg-[#0A0A0A] border-[#262626] hover:border-zinc-700 hover:bg-[#161616]'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400 mb-1">
                        <span className="text-blue-400 font-semibold">{cls.topic}</span>
                        <span>•</span>
                        <span>{cls.articleCount} Sources</span>
                      </div>
                      <h4 className="font-bold text-sm text-zinc-200 hover:text-blue-400 transition-colors">
                        {cls.headline}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{cls.summary}</p>
                    </div>

                    <span
                      className={`px-2 py-1 text-[10px] font-mono rounded font-bold uppercase shrink-0 ${
                        cls.riskLevel === 'CRITICAL'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : cls.riskLevel === 'HIGH'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      }`}
                    >
                      {cls.riskLevel}
                    </span>
                  </div>

                  {/* Key takeaways chips */}
                  <div className="mt-3 pt-3 border-t border-[#262626] flex flex-wrap gap-2 text-[11px] text-zinc-300">
                    {cls.keyTakeaways.slice(0, 2).map((takeaway, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-[#161616] border border-[#262626] text-zinc-300 truncate max-w-xs"
                      >
                        • {takeaway}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live Stream & Regional Risk Grid */}
        <div className="space-y-6">
          {/* Regional Risk Grid */}
          <div
            className={`p-5 rounded-2xl border ${
              darkMode ? 'bg-[#111111] border-[#262626]' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center space-x-2 mb-4">
              <Globe2 className="w-4 h-4 text-blue-400" />
              <h3 className="font-bold text-sm font-mono text-zinc-100">Geographic Threat Index</h3>
            </div>

            <div className="space-y-2.5">
              {regionalRisks.map((reg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                    darkMode ? 'bg-[#0A0A0A] border-[#262626]' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-zinc-200">{reg.region}</div>
                    <div className="text-[10px] font-mono text-zinc-400">{reg.trend}</div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-mono rounded font-bold uppercase ${
                        reg.level === 'CRITICAL'
                          ? 'bg-red-500/20 text-red-400'
                          : reg.level === 'HIGH'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-emerald-500/20 text-emerald-400'
                      }`}
                    >
                      {reg.level}
                    </span>
                    <div className="text-[10px] font-mono text-zinc-400 mt-1">Score: {reg.score}/100</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Media Bias Distribution Pie */}
          <div
            className={`p-5 rounded-2xl border ${
              darkMode ? 'bg-[#111111] border-[#262626]' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <h3 className="font-bold text-sm font-mono text-zinc-100 mb-2">Media Bias Spectrum Balance</h3>
            <div className="h-40 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={biasData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={65}>
                    {biasData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono mt-2">
              {biasData.map((b, i) => (
                <div key={i} className="flex items-center space-x-1.5 text-zinc-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: b.color }}></span>
                  <span className="truncate">{b.name}: {b.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Live Feed Preview */}
          <div
            className={`p-5 rounded-2xl border ${
              darkMode ? 'bg-[#111111] border-[#262626]' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm font-mono text-zinc-100">Live Article Stream</h3>
              <button
                onClick={() => setActiveView('feed')}
                className="text-xs text-blue-400 hover:underline font-mono"
              >
                View Feed →
              </button>
            </div>

            <div className="space-y-3">
              {articles.slice(0, 4).map((art) => (
                <div
                  key={art.id}
                  onClick={() => onSelectArticle(art)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    darkMode
                      ? 'bg-[#0A0A0A] border-[#262626] hover:bg-[#161616] hover:border-zinc-700'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mb-1">
                    <span className="text-blue-400 font-semibold">{art.source}</span>
                    <span>Score: {art.credibilityScore}/100</span>
                  </div>
                  <div className="font-semibold text-xs text-zinc-200 line-clamp-2 hover:text-blue-400 transition-colors">
                    {art.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
