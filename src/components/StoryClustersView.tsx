import React, { useState } from 'react';
import { Layers, Shield, Clock, ArrowRight, ExternalLink, Activity, Sparkles } from 'lucide-react';
import { StoryCluster, Article } from '../types';

interface StoryClustersViewProps {
  clusters: StoryCluster[];
  onSelectArticle: (article: Article) => void;
  darkMode: boolean;
}

export const StoryClustersView: React.FC<StoryClustersViewProps> = ({
  clusters,
  onSelectArticle,
  darkMode,
}) => {
  const [selectedClusterId, setSelectedClusterId] = useState<string>(clusters[0]?.id || '');

  const activeCluster = clusters.find((c) => c.id === selectedClusterId) || clusters[0];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Title Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-slate-100 flex items-center space-x-2">
            <Layers className="w-6 h-6 text-blue-400" />
            <span>Story Clustering & Topic Synthesis</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Automated entity-clustering algorithm grouping 42,000+ daily articles into coherent threat and event narratives.
          </p>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left List of Clusters */}
        <div className="space-y-3">
          <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            Active Event Clusters ({clusters.length})
          </div>
          {clusters.map((cls) => {
            const isSelected = cls.id === activeCluster?.id;
            return (
              <div
                key={cls.id}
                onClick={() => setSelectedClusterId(cls.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-blue-950/40 border-blue-500/50 shadow-lg shadow-blue-500/10'
                    : darkMode
                    ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                  <span className="text-blue-400 font-bold">{cls.topic}</span>
                  <span
                    className={`px-1.5 py-0.5 text-[9px] rounded font-bold uppercase ${
                      cls.riskLevel === 'CRITICAL' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                    }`}
                  >
                    {cls.riskLevel}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-200 line-clamp-2">{cls.headline}</h3>
                <div className="text-[11px] text-slate-400 font-mono mt-2 flex items-center justify-between">
                  <span>{cls.articleCount} Sources Ingested</span>
                  <span>Impact: {cls.marketImpactScore}/100</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Deep Dive into Active Cluster */}
        {activeCluster && (
          <div className="lg:col-span-2 space-y-6">
            <div
              className={`p-6 rounded-2xl border ${
                darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="text-xs font-mono text-blue-400 uppercase font-bold tracking-wider">
                    {activeCluster.topic}
                  </span>
                  <h2 className="text-xl font-bold font-mono text-slate-100 mt-1">{activeCluster.headline}</h2>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-300 font-mono text-xs font-bold border border-blue-500/20">
                    {activeCluster.articleCount} Articles Ingested
                  </span>
                </div>
              </div>

              {/* Cluster Summary */}
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-slate-800">
                {activeCluster.summary}
              </p>

              {/* Media Coverage Bias Balance Gauge */}
              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                  <span>Coverage Political Balance (Left / Center / Right)</span>
                  <span>Center Dominant</span>
                </div>
                <div className="h-3 rounded-full overflow-hidden flex text-[10px] font-mono text-white font-bold text-center">
                  <div
                    style={{ width: `${activeCluster.biasDistribution.left}%` }}
                    className="bg-cyan-500 flex items-center justify-center"
                    title={`Left Stance: ${activeCluster.biasDistribution.left}%`}
                  >
                    {activeCluster.biasDistribution.left}%
                  </div>
                  <div
                    style={{ width: `${activeCluster.biasDistribution.center}%` }}
                    className="bg-blue-600 flex items-center justify-center"
                    title={`Center Stance: ${activeCluster.biasDistribution.center}%`}
                  >
                    {activeCluster.biasDistribution.center}%
                  </div>
                  <div
                    style={{ width: `${activeCluster.biasDistribution.right}%` }}
                    className="bg-purple-600 flex items-center justify-center"
                    title={`Right Stance: ${activeCluster.biasDistribution.right}%`}
                  >
                    {activeCluster.biasDistribution.right}%
                  </div>
                </div>
              </div>

              {/* Strategic Takeaways */}
              <div className="mt-6 space-y-2">
                <h4 className="font-bold font-mono text-xs text-slate-200">AI Synthesized Strategic Takeaways</h4>
                <div className="space-y-1.5 text-xs text-slate-300 font-mono">
                  {activeCluster.keyTakeaways.map((take, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-start space-x-2">
                      <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <span>{take}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline Events */}
              <div className="mt-6 space-y-3">
                <h4 className="font-bold font-mono text-xs text-slate-200">Coverage Chronology & Evolution</h4>
                <div className="relative pl-4 border-l border-slate-800 space-y-4 text-xs font-mono">
                  {activeCluster.timeline.map((ev, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-blue-500"></div>
                      <div className="text-[10px] text-blue-400 font-bold">{ev.time}</div>
                      <div className="text-slate-200 font-sans font-medium mt-0.5">{ev.event}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Source: {ev.source}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cluster Articles List */}
              <div className="mt-6 pt-5 border-t border-slate-800 space-y-3">
                <h4 className="font-bold font-mono text-xs text-slate-200">Ingested Wire Reports in this Cluster</h4>
                <div className="space-y-2">
                  {activeCluster.articles.map((art) => (
                    <div
                      key={art.id}
                      onClick={() => onSelectArticle(art)}
                      className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 hover:border-slate-700 cursor-pointer flex items-center justify-between text-xs transition-colors"
                    >
                      <div>
                        <div className="text-[10px] font-mono text-blue-400">{art.source}</div>
                        <div className="font-semibold text-slate-200 mt-0.5">{art.title}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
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
