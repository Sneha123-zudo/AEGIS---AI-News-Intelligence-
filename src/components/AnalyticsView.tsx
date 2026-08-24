import React from 'react';
import { BarChart3, TrendingUp, ShieldAlert, Activity, ArrowUpRight } from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

interface AnalyticsViewProps {
  darkMode: boolean;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ darkMode }) => {
  const sentimentTimeline = [
    { date: 'Jul 27', sentiment: 0.22, volume: 38000 },
    { date: 'Jul 28', sentiment: 0.15, volume: 41000 },
    { date: 'Jul 29', sentiment: -0.05, volume: 43500 },
    { date: 'Jul 30', sentiment: -0.28, volume: 46000 },
    { date: 'Jul 31', sentiment: -0.12, volume: 42000 },
    { date: 'Aug 01', sentiment: -0.08, volume: 40500 },
    { date: 'Aug 02', sentiment: -0.14, volume: 42850 },
  ];

  const categoryVolume = [
    { category: 'Technology', volume: 14200 },
    { category: 'Geopolitics', volume: 11800 },
    { category: 'Finance', volume: 8500 },
    { category: 'Defense', volume: 4900 },
    { category: 'Energy', volume: 3450 },
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Title Bar */}
      <div>
        <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-slate-100 flex items-center space-x-2">
          <BarChart3 className="w-6 h-6 text-blue-400" />
          <span>Advanced Sentiment & Velocity Analytics</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          7-day longitudinal trends tracking coverage velocity, sentiment shifts, and sector volatility.
        </p>
      </div>

      {/* Grid of Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Sentiment Shift vs Volume */}
        <div
          className={`p-5 rounded-2xl border ${
            darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <h3 className="font-bold text-sm font-mono text-slate-100 mb-1">
            Macro Sentiment Shift Index (-1.0 to +1.0)
          </h3>
          <p className="text-xs text-slate-400 mb-4">Tracking global news sentiment inflection points over 7 days</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sentimentTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[-0.5, 0.5]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#0f172a' : '#ffffff',
                    borderColor: '#334155',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="sentiment" stroke="#3b82f6" strokeWidth={2} fill="#3b82f6" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Category Volume Leaderboard */}
        <div
          className={`p-5 rounded-2xl border ${
            darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <h3 className="font-bold text-sm font-mono text-slate-100 mb-1">
            24H Sector Coverage Distribution
          </h3>
          <p className="text-xs text-slate-400 mb-4">Total ingested wire reports per industry vertical</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryVolume}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                <XAxis dataKey="category" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: darkMode ? '#0f172a' : '#ffffff',
                    borderColor: '#334155',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="volume" fill="#06b6d4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
