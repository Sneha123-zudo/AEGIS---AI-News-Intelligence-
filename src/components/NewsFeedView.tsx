import React, { useState } from 'react';
import {
  Search,
  Filter,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ExternalLink,
  Layers,
  Sparkles,
  SlidersHorizontal,
  Grid,
  List,
  ChevronDown,
  ArrowUpDown,
  BookMarked,
  Share2,
} from 'lucide-react';
import { Article, FilterState, RiskLevel, CredibilityTier, SentimentType, BiasSpectrum } from '../types';

interface NewsFeedViewProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onVerifyArticle: (article: Article) => void;
  darkMode: boolean;
}

export const NewsFeedView: React.FC<NewsFeedViewProps> = ({
  articles,
  onSelectArticle,
  onVerifyArticle,
  darkMode,
}) => {
  const [viewDensity, setViewDensity] = useState<'compact' | 'detailed'>('detailed');
  const [sortBy, setSortBy] = useState<'newest' | 'risk' | 'credibility'>('newest');

  // Filter States
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    categories: [],
    riskLevels: [],
    credibilityTiers: [],
    sentiments: [],
    biases: [],
    dateRange: 'all',
    minCredibilityScore: 0,
    hasFactCheck: false,
  });

  const categories = ['GEOPOLITICS', 'TECHNOLOGY', 'FINANCE', 'ENERGY', 'DEFENSE', 'POLICY', 'CYBERSECURITY'];
  const riskLevels: RiskLevel[] = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

  // Filter application
  const filteredArticles = articles
    .filter((art) => {
      if (
        filters.searchQuery &&
        !art.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) &&
        !art.summary.toLowerCase().includes(filters.searchQuery.toLowerCase()) &&
        !art.source.toLowerCase().includes(filters.searchQuery.toLowerCase())
      ) {
        return false;
      }

      if (filters.categories.length > 0 && !filters.categories.includes(art.category)) {
        return false;
      }

      if (filters.riskLevels.length > 0 && !filters.riskLevels.includes(art.riskLevel)) {
        return false;
      }

      if (filters.minCredibilityScore > 0 && art.credibilityScore < filters.minCredibilityScore) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'risk') {
        const order: Record<RiskLevel, number> = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
        return order[b.riskLevel] - order[a.riskLevel];
      }
      if (sortBy === 'credibility') {
        return b.credibilityScore - a.credibilityScore;
      }
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });

  const toggleCategory = (cat: string) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat],
    }));
  };

  const toggleRisk = (risk: RiskLevel) => {
    setFilters((prev) => ({
      ...prev,
      riskLevels: prev.riskLevels.includes(risk)
        ? prev.riskLevels.filter((r) => r !== risk)
        : [...prev.riskLevels, risk],
    }));
  };

  return (
    <div className="space-y-5 animate-fadeIn pb-12">
      {/* Top Controls Bar */}
      <div
        className={`p-4 rounded-2xl border space-y-3 ${
          darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              placeholder="Filter live stream by keyword, entity, source..."
              className={`w-full pl-9 pr-3 py-1.5 rounded-lg border text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                darkMode
                  ? 'bg-slate-950 border-slate-800 text-slate-200 placeholder-slate-500'
                  : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          {/* Right Layout & Sort Toggles */}
          <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
            {/* Sort Selector */}
            <div className="flex items-center space-x-1.5 text-xs font-mono text-slate-400">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className={`px-2 py-1 rounded border text-xs font-mono focus:outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <option value="newest">Newest First</option>
                <option value="risk">Highest Risk</option>
                <option value="credibility">Highest Credibility</option>
              </select>
            </div>

            {/* View Density Switch */}
            <div className={`flex items-center p-0.5 rounded-lg border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
              <button
                onClick={() => setViewDensity('compact')}
                className={`p-1.5 rounded-md ${viewDensity === 'compact' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
                title="Compact Terminal View"
              >
                <List className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewDensity('detailed')}
                className={`p-1.5 rounded-md ${viewDensity === 'detailed' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
                title="Detailed Cards View"
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category & Risk Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/60 text-xs">
          <span className="text-slate-400 font-mono text-[11px] mr-1">Categories:</span>
          {categories.map((cat) => {
            const isSelected = filters.categories.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : darkMode
                    ? 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
                    : 'bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}

          <div className="h-4 w-px bg-slate-700/50 mx-1 hidden sm:block"></div>

          <span className="text-slate-400 font-mono text-[11px] mr-1">Risk:</span>
          {riskLevels.map((risk) => {
            const isSelected = filters.riskLevels.includes(risk);
            return (
              <button
                key={risk}
                onClick={() => toggleRisk(risk)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono uppercase font-bold transition-all ${
                  isSelected
                    ? risk === 'CRITICAL'
                      ? 'bg-red-600 text-white'
                      : risk === 'HIGH'
                      ? 'bg-amber-600 text-white'
                      : 'bg-blue-600 text-white'
                    : darkMode
                    ? 'bg-slate-950 border border-slate-800 text-slate-400'
                    : 'bg-slate-100 border border-slate-200 text-slate-600'
                }`}
              >
                {risk}
              </button>
            );
          })}
        </div>
      </div>

      {/* Articles Count Status */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
        <span>Showing {filteredArticles.length} of {articles.length} verified intelligence reports</span>
        <span className="flex items-center space-x-1 text-emerald-400">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Real-time Stream Syncing</span>
        </span>
      </div>

      {/* Main Feed Container */}
      {viewDensity === 'compact' ? (
        /* Compact Bloomberg Terminal List View */
        <div
          className={`rounded-2xl border overflow-hidden ${
            darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div className="divide-y divide-slate-800/60 font-mono text-xs">
            {filteredArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => onSelectArticle(art)}
                className={`p-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 cursor-pointer transition-colors ${
                  darkMode ? 'hover:bg-slate-800/60' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center space-x-3 min-w-0 flex-1">
                  <span
                    className={`px-1.5 py-0.5 text-[9px] rounded font-bold uppercase shrink-0 ${
                      art.riskLevel === 'CRITICAL'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : art.riskLevel === 'HIGH'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}
                  >
                    {art.riskLevel}
                  </span>
                  <span className="text-blue-400 font-semibold shrink-0 max-w-[140px] truncate">{art.source}</span>
                  <span className="text-slate-200 font-sans font-medium truncate">{art.title}</span>
                </div>

                <div className="flex items-center space-x-4 shrink-0 text-[11px] text-slate-400">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">{art.category}</span>
                  <span>Credibility: {art.credibilityScore}%</span>
                  <span className="text-slate-500">{new Date(art.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Detailed Story Cards View */
        <div className="space-y-4">
          {filteredArticles.map((art) => (
            <div
              key={art.id}
              className={`p-5 rounded-2xl border transition-all ${
                darkMode
                  ? 'bg-slate-900/90 border-slate-800/90 hover:border-slate-700 hover:shadow-xl'
                  : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="text-blue-400 font-bold">{art.source}</span>
                    <span className="text-slate-500">•</span>
                    <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 font-semibold border border-blue-500/20">
                      {art.category}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400">{new Date(art.timestamp).toUTCString().slice(0, 22)}</span>
                  </div>

                  <h2
                    onClick={() => onSelectArticle(art)}
                    className="text-base md:text-lg font-bold text-slate-100 hover:text-blue-400 cursor-pointer transition-colors leading-snug"
                  >
                    {art.title}
                  </h2>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span
                    className={`px-2.5 py-1 text-[10px] font-mono rounded-lg font-bold uppercase ${
                      art.riskLevel === 'CRITICAL'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                        : art.riskLevel === 'HIGH'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}
                  >
                    {art.riskLevel} RISK
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    Truth Index: <strong className="text-emerald-400">{art.credibilityScore}%</strong>
                  </span>
                </div>
              </div>

              {/* Summary Body */}
              <p className="text-xs text-slate-300 mt-3 leading-relaxed">{art.summary}</p>

              {/* Key Entities & Metadata Footer */}
              <div className="mt-4 pt-3 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                {/* Entities */}
                <div className="flex items-center space-x-1.5 overflow-x-auto py-0.5">
                  <span className="text-slate-500 font-mono text-[11px]">Entities:</span>
                  {art.keyEntities.map((ent, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/60 text-slate-300 font-mono text-[11px] whitespace-nowrap"
                    >
                      {ent.name}
                    </span>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={() => onVerifyArticle(art)}
                    className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-mono text-[11px] font-semibold border border-emerald-500/20 transition-all"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>AI Verify</span>
                  </button>

                  <button
                    onClick={() => onSelectArticle(art)}
                    className="flex items-center space-x-1 px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-[11px] font-semibold transition-all shadow-sm"
                  >
                    <span>Deep Dive</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
