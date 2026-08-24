import React, { useState } from 'react';
import { FileText, Sparkles, Download, Share2, CheckCircle2, ShieldAlert, ArrowRight, Printer } from 'lucide-react';
import { ExecutiveReport } from '../types';

interface ExecutiveReportsViewProps {
  reports: ExecutiveReport[];
  onGenerateNewReport: (sector: string, focusArea: string) => Promise<any>;
  darkMode: boolean;
}

export const ExecutiveReportsView: React.FC<ExecutiveReportsViewProps> = ({
  reports,
  onGenerateNewReport,
  darkMode,
}) => {
  const [selectedSector, setSelectedSector] = useState('Technology & AI Infrastructure');
  const [focusArea, setFocusArea] = useState('Regulatory Compliance & Supply Chains');
  const [generating, setGenerating] = useState(false);
  const [currentReport, setCurrentReport] = useState<ExecutiveReport | null>(reports[0] || null);

  const handleGenerate = async () => {
    if (generating) return;
    setGenerating(true);
    try {
      const newRep = await onGenerateNewReport(selectedSector, focusArea);
      setCurrentReport(newRep);
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  const sectors = [
    'Technology & AI Infrastructure',
    'Global Macro & Geopolitics',
    'Defense & Cyber Security',
    'Energy & Commodity Markets',
    'Central Banking & Financial Markets',
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Title Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold font-mono tracking-tight text-slate-100 flex items-center space-x-2">
            <FileText className="w-6 h-6 text-blue-400" />
            <span>Executive Intelligence Reports & AI Briefings</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Synthesized strategic briefings for directors, risk committees, and executive decision-makers.
          </p>
        </div>
      </div>

      {/* AI Report Generator Bar */}
      <div
        className={`p-5 rounded-2xl border ${
          darkMode
            ? 'bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border-slate-800'
            : 'bg-gradient-to-r from-blue-50 via-indigo-50 to-white border-blue-200'
        }`}
      >
        <div className="flex items-center space-x-2 text-xs font-mono text-blue-400 font-bold mb-3">
          <Sparkles className="w-4 h-4" />
          <span>Aegis On-Demand Report Generator</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-mono text-slate-400 mb-1">Target Sector:</label>
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className={`w-full px-3 py-2 rounded-xl border text-xs font-mono focus:outline-none ${
                darkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              {sectors.map((sec, idx) => (
                <option key={idx} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-mono text-slate-400 mb-1">Strategic Focus Area:</label>
            <input
              type="text"
              value={focusArea}
              onChange={(e) => setFocusArea(e.target.value)}
              placeholder="e.g. EU AI Act & TSMC Capex"
              className={`w-full px-3 py-2 rounded-xl border text-xs font-mono focus:outline-none ${
                darkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
              }`}
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-mono text-xs font-bold shadow-lg shadow-blue-500/25 transition-all"
            >
              {generating ? (
                <span className="flex items-center space-x-2">
                  <span className="h-3 w-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Synthesizing Report...</span>
                </span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Briefing</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Active Report View */}
      {currentReport && (
        <div
          className={`p-6 md:p-8 rounded-2xl border space-y-6 ${
            darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          {/* Report Title & Metadata Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div className="flex items-center space-x-2 text-xs font-mono text-blue-400 font-bold uppercase tracking-wider">
                <span>{currentReport.sector}</span>
                <span>•</span>
                <span>{currentReport.date}</span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold font-mono text-slate-100 mt-1">
                {currentReport.title}
              </h2>
            </div>

            <div className="flex items-center space-x-2 shrink-0 font-mono text-xs">
              <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                Confidence: {currentReport.confidenceScore}%
              </span>
              <button
                onClick={() => window.print()}
                className="p-2 rounded-lg border border-slate-800 hover:bg-slate-800 text-slate-300"
                title="Print Report"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Executive Summary */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
            <span className="text-[11px] font-mono text-slate-400 uppercase font-bold block">EXECUTIVE SUMMARY</span>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">{currentReport.summary}</p>
          </div>

          {/* Key Findings & Risks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Key Findings */}
            <div className="space-y-3">
              <h3 className="font-bold font-mono text-xs text-blue-400 uppercase tracking-wider flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Key Intelligence Findings</span>
              </h3>
              <div className="space-y-2">
                {currentReport.keyFindings?.map((find, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/80 text-xs text-slate-300">
                    • {find}
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Risks */}
            <div className="space-y-3">
              <h3 className="font-bold font-mono text-xs text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4" />
                <span>Strategic Risks & Vulnerabilities</span>
              </h3>
              <div className="space-y-2">
                {currentReport.strategicRisks?.map((risk, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/80 text-xs text-slate-300">
                    • {risk}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="p-5 rounded-xl bg-gradient-to-r from-blue-950/30 to-indigo-950/30 border border-blue-800/50 space-y-3">
            <h3 className="font-bold font-mono text-xs text-blue-400 uppercase tracking-wider flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Aegis Actionable Recommendations</span>
            </h3>
            <div className="space-y-2">
              {currentReport.aiRecommendations?.map((rec, i) => (
                <div key={i} className="flex items-start space-x-2 text-xs text-slate-200">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
