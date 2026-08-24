import React, { useState } from 'react';
import { Users, Search, Shield, Activity, ArrowUpRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { EntityDossier, Article } from '../types';

interface EntityExplorerViewProps {
  entities: EntityDossier[];
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  darkMode: boolean;
}

export const EntityExplorerView: React.FC<EntityExplorerViewProps> = ({
  entities,
  articles,
  onSelectArticle,
  darkMode,
}) => {
  const [selectedEntityId, setSelectedEntityId] = useState<string>(entities[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntities = entities.filter((e) =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeEntity = entities.find((e) => e.id === selectedEntityId) || entities[0];

  const relatedArticles = articles.filter((a) =>
    a.keyEntities.some((ent) => ent.name.toLowerCase() === activeEntity?.name.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Title Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-slate-100 flex items-center space-x-2">
            <Users className="w-6 h-6 text-blue-400" />
            <span>Entity Dossiers & Actor Profiling</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time profiles for corporations, regulatory bodies, political actors, and sovereign military entities.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search entity dossiers..."
            className={`w-full pl-9 pr-3 py-1.5 rounded-lg border text-xs focus:outline-none ${
              darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
            }`}
          />
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Entities List */}
        <div className="space-y-3">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            Tracked Entities ({filteredEntities.length})
          </div>
          <div className="space-y-2">
            {filteredEntities.map((ent) => {
              const isSelected = ent.id === activeEntity?.id;
              return (
                <div
                  key={ent.id}
                  onClick={() => setSelectedEntityId(ent.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-blue-950/40 border-blue-500/50 shadow-md shadow-blue-500/10'
                      : darkMode
                      ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                    <span className="text-blue-400 font-bold">{ent.category}</span>
                    <span>Score: {ent.influenceScore}/100</span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-200">{ent.name}</h3>
                  <div className="text-[11px] text-slate-400 font-mono mt-2 flex items-center justify-between">
                    <span>{ent.mentionCount24h} Mentions/24h</span>
                    <span
                      className={`font-bold ${
                        ent.sentimentTrend === 'IMPROVING'
                          ? 'text-emerald-400'
                          : ent.sentimentTrend === 'DETERIORATING'
                          ? 'text-red-400'
                          : 'text-slate-400'
                      }`}
                    >
                      {ent.sentimentTrend}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Active Dossier Deep Dive */}
        {activeEntity && (
          <div className="lg:col-span-2 space-y-6">
            <div
              className={`p-6 rounded-2xl border space-y-6 ${
                darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-blue-400 uppercase font-bold tracking-wider">
                    {activeEntity.category} DOSSIER
                  </span>
                  <h2 className="text-2xl font-bold font-mono text-slate-100 mt-1">{activeEntity.name}</h2>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed max-w-xl">
                    {activeEntity.description}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-right font-mono">
                  <div className="text-[10px] text-slate-400">INFLUENCE RATING</div>
                  <div className="text-2xl font-bold text-blue-400">{activeEntity.influenceScore}/100</div>
                </div>
              </div>

              {/* Entity Key Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
                {activeEntity.keyMetrics.map((met, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <div className="text-[10px] text-slate-400">{met.label}</div>
                    <div className="text-sm font-bold text-slate-200 mt-0.5">{met.value}</div>
                  </div>
                ))}
              </div>

              {/* Recent Article Mentions */}
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <h3 className="font-bold font-mono text-xs text-slate-200">
                  Recent Intelligence Mentions ({relatedArticles.length})
                </h3>
                <div className="space-y-2">
                  {relatedArticles.map((art) => (
                    <div
                      key={art.id}
                      onClick={() => onSelectArticle(art)}
                      className="p-3.5 rounded-xl border border-slate-800 bg-slate-950/40 hover:border-slate-700 cursor-pointer flex items-center justify-between text-xs transition-colors"
                    >
                      <div>
                        <div className="text-[10px] font-mono text-blue-400">{art.source}</div>
                        <div className="font-semibold text-slate-200 mt-0.5">{art.title}</div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-500 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
