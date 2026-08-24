import React, { useState } from 'react';
import { Network, Search, Filter, Shield, Activity, Sparkles, ZoomIn, ZoomOut, RefreshCw, Layers } from 'lucide-react';
import { KnowledgeNode, KnowledgeLink } from '../types';

interface KnowledgeGraphViewProps {
  graphData: { nodes: KnowledgeNode[]; links: KnowledgeLink[] };
  darkMode: boolean;
}

export const KnowledgeGraphView: React.FC<KnowledgeGraphViewProps> = ({
  graphData,
  darkMode,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('n-tsmc');
  const [nodeFilter, setNodeFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const selectedNode = graphData.nodes.find((n) => n.id === selectedNodeId) || graphData.nodes[0];

  const filteredNodes = graphData.nodes.filter((n) => {
    if (nodeFilter !== 'ALL' && n.category !== nodeFilter) return false;
    if (searchQuery && !n.label.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Calculate node positions in a nice layout circle/grid for SVG rendering
  const width = 800;
  const height = 500;
  const centerX = width / 2;
  const centerY = height / 2;

  const nodePositions: Record<string, { x: number; y: number }> = {};
  graphData.nodes.forEach((node, i) => {
    const angle = (i / graphData.nodes.length) * 2 * Math.PI;
    const radius = 180;
    nodePositions[node.id] = {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  // Connected links for selected node
  const connectedLinks = graphData.links.filter(
    (l) => l.source === selectedNode?.id || l.target === selectedNode?.id
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Title Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-slate-100 flex items-center space-x-2">
            <Network className="w-6 h-6 text-blue-400" />
            <span>Interactive Entity Knowledge Graph</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time entity relationship mapping across corporations, governments, regulators, and geopolitical chokepoints.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center space-x-2 text-xs font-mono">
          {['ALL', 'COMPANY', 'REGULATOR', 'GOVERNMENT'].map((cat) => (
            <button
              key={cat}
              onClick={() => setNodeFilter(cat)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-all ${
                nodeFilter === cat
                  ? 'bg-blue-600 text-white font-bold'
                  : darkMode
                  ? 'bg-slate-900 border border-slate-800 text-slate-400'
                  : 'bg-slate-100 border border-slate-200 text-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Graph Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: SVG Canvas */}
        <div
          className={`lg:col-span-2 p-4 rounded-2xl border relative overflow-hidden flex flex-col justify-between ${
            darkMode ? 'bg-slate-950/90 border-slate-800' : 'bg-slate-900 border-slate-800'
          }`}
          style={{ minHeight: '520px' }}
        >
          {/* Top Canvas Controls */}
          <div className="flex items-center justify-between z-10 text-xs font-mono">
            <div className="relative w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find entity node..."
                className="w-full pl-8 pr-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-slate-400">
              <button onClick={() => setZoomLevel((z) => Math.min(z + 0.15, 1.5))} className="p-1 hover:text-white">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button onClick={() => setZoomLevel((z) => Math.max(z - 0.15, 0.7))} className="p-1 hover:text-white">
                <ZoomOut className="w-4 h-4" />
              </button>
              <button onClick={() => setZoomLevel(1)} className="p-1 hover:text-white">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SVG Canvas Rendering */}
          <div className="flex-1 flex items-center justify-center my-2 overflow-hidden cursor-grab active:cursor-grabbing">
            <svg
              width="100%"
              height="440"
              viewBox="0 0 800 500"
              style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.2s ease-out' }}
            >
              <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Draw Links */}
              {graphData.links.map((link, idx) => {
                const sourcePos = nodePositions[link.source];
                const targetPos = nodePositions[link.target];
                if (!sourcePos || !targetPos) return null;

                const isConnectedToSelected = link.source === selectedNodeId || link.target === selectedNodeId;

                return (
                  <g key={idx}>
                    <line
                      x1={sourcePos.x}
                      y1={sourcePos.y}
                      x2={targetPos.x}
                      y2={targetPos.y}
                      stroke={isConnectedToSelected ? '#3b82f6' : '#334155'}
                      strokeWidth={isConnectedToSelected ? 2.5 : 1}
                      strokeOpacity={isConnectedToSelected ? 0.9 : 0.4}
                      strokeDasharray={link.sentiment === 'NEGATIVE' ? '4,4' : undefined}
                    />
                  </g>
                );
              })}

              {/* Draw Nodes */}
              {filteredNodes.map((node) => {
                const pos = nodePositions[node.id];
                if (!pos) return null;

                const isSelected = node.id === selectedNodeId;
                const nodeColor =
                  node.risk === 'CRITICAL'
                    ? '#ef4444'
                    : node.risk === 'HIGH'
                    ? '#f59e0b'
                    : node.category === 'COMPANY'
                    ? '#3b82f6'
                    : '#06b6d4';

                return (
                  <g
                    key={node.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => setSelectedNodeId(node.id)}
                    className="cursor-pointer group"
                  >
                    <circle
                      r={node.size / 2}
                      fill={nodeColor}
                      fillOpacity={isSelected ? 0.9 : 0.6}
                      stroke={isSelected ? '#ffffff' : '#1e293b'}
                      strokeWidth={isSelected ? 3 : 1.5}
                      filter={isSelected ? 'url(#glow)' : undefined}
                      className="transition-all hover:scale-125"
                    />
                    <text
                      y={node.size / 2 + 14}
                      textAnchor="middle"
                      fill={isSelected ? '#ffffff' : '#94a3b8'}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Canvas Footer Legend */}
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-800/80 pt-2 z-10">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                <span>Company</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span>
                <span>Regulator / Govt</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <span>High Risk Threat</span>
              </span>
            </div>
            <span>Nodes: {graphData.nodes.length} | Connections: {graphData.links.length}</span>
          </div>
        </div>

        {/* Right Inspector Panel */}
        {selectedNode && (
          <div
            className={`p-5 rounded-2xl border space-y-5 ${
              darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-blue-400 font-bold">{selectedNode.category} DOSSIER</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    selectedNode.risk === 'CRITICAL' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {selectedNode.risk} RISK
                </span>
              </div>
              <h2 className="text-lg font-bold font-mono text-slate-100 mt-1">{selectedNode.label}</h2>
            </div>

            {/* Entity Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800 font-mono text-xs">
              <div>
                <div className="text-[10px] text-slate-400">MENTION VOLUME</div>
                <div className="text-sm font-bold text-slate-200">{selectedNode.mentions} / 24h</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">SENTIMENT AVG</div>
                <div className="text-sm font-bold text-blue-400">{selectedNode.sentiment}</div>
              </div>
            </div>

            {/* Connected Relationships List */}
            <div className="space-y-3">
              <h3 className="font-bold font-mono text-xs text-slate-200">
                Active Strategic Relationships ({connectedLinks.length})
              </h3>
              <div className="space-y-2 text-xs font-mono">
                {connectedLinks.map((link, idx) => {
                  const targetNode = graphData.nodes.find(
                    (n) => n.id === (link.source === selectedNode.id ? link.target : link.source)
                  );
                  return (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 space-y-1"
                    >
                      <div className="flex items-center justify-between font-bold text-slate-200">
                        <span>→ {targetNode?.label}</span>
                        <span
                          className={`text-[10px] ${
                            link.sentiment === 'POSITIVE'
                              ? 'text-emerald-400'
                              : link.sentiment === 'NEGATIVE'
                              ? 'text-red-400'
                              : 'text-slate-400'
                          }`}
                        >
                          {link.sentiment}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 font-sans">{link.relation}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
