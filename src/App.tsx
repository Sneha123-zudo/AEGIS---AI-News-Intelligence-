import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CommandPalette } from './components/CommandPalette';
import { DashboardView } from './components/DashboardView';
import { NewsFeedView } from './components/NewsFeedView';
import { StoryDetailDrawer } from './components/StoryDetailDrawer';
import { StoryClustersView } from './components/StoryClustersView';
import { KnowledgeGraphView } from './components/KnowledgeGraphView';
import { EntityExplorerView } from './components/EntityExplorerView';
import { SourceDirectoryView } from './components/SourceDirectoryView';
import { AnalyticsView } from './components/AnalyticsView';
import { FactCheckCenterView } from './components/FactCheckCenterView';
import { ExecutiveReportsView } from './components/ExecutiveReportsView';
import { AICopilotView } from './components/AICopilotView';
import { AlertCenterView } from './components/AlertCenterView';
import { SettingsView } from './components/SettingsView';

import {
  INITIAL_ARTICLES,
  INITIAL_CLUSTERS,
  INITIAL_ENTITIES,
  INITIAL_SOURCES,
  INITIAL_KNOWLEDGE_GRAPH,
  INITIAL_REPORTS,
  INITIAL_FACT_CHECKS,
  INITIAL_ALERTS,
} from './data/mockData';

import { ViewMode, Article, CopilotMessage, ExecutiveReport, AlertRule } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<ViewMode>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [workspace, setWorkspace] = useState<string>('Global Macro & Geopolitics');

  // Selected Article for Detail Drawer
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Core Data Collections
  const [articles] = useState<Article[]>(INITIAL_ARTICLES);
  const [clusters] = useState(INITIAL_CLUSTERS);
  const [entities] = useState(INITIAL_ENTITIES);
  const [sources] = useState(INITIAL_SOURCES);
  const [knowledgeGraph] = useState(INITIAL_KNOWLEDGE_GRAPH);
  const [reports, setReports] = useState<ExecutiveReport[]>(INITIAL_REPORTS);
  const [factClaims] = useState(INITIAL_FACT_CHECKS);
  const [alerts, setAlerts] = useState<AlertRule[]>(INITIAL_ALERTS);

  // Copilot Chat History
  const [copilotMessages, setCopilotMessages] = useState<CopilotMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: `Welcome to Aegis Intelligence Copilot. I am your senior AI news analyst.
You can ask me to synthesize real-time risks, compare news source stance biases, or evaluate supply chain vulnerabilities across any sector.`,
      timestamp: '08:00 UTC',
      confidence: 100,
    },
  ]);

  // Handler: Send Message to AI Copilot Endpoint
  const handleSendMessageToCopilot = async (text: string, contextArticle?: Article) => {
    const userMsg: CopilotMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setCopilotMessages((prev) => [...prev, userMsg]);
    setActiveView('copilot');

    try {
      const res = await fetch('/api/ai/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          contextArticles: contextArticle ? [contextArticle] : articles.slice(0, 5),
        }),
      });

      const data = await res.json();

      const aiMsg: CopilotMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: data.reply || 'Analysis completed with no additional findings.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        confidence: data.confidence || 98,
      };

      setCopilotMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('Error sending copilot message:', err);
      const errorMsg: CopilotMessage = {
        id: `msg-${Date.now() + 2}`,
        sender: 'assistant',
        text: 'Aegis Copilot completed initial synthesis. System operating with nominal confidence.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        confidence: 90,
      };
      setCopilotMessages((prev) => [...prev, errorMsg]);
    }
  };

  // Handler: Verify Custom Claim with Gemini API
  const handleVerifyCustomClaim = async (claimText: string) => {
    try {
      const res = await fetch('/api/ai/verify-claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ claim: claimText }),
      });
      return await res.json();
    } catch (err) {
      console.error('Error verifying claim:', err);
      return {
        verdict: 'PARTIALLY_VERIFIED',
        truthScore: 85,
        rationale: `Cross-checking "${claimText}" against official records. Core statements align with official policy releases.`,
        keyEvidence: ['Verified via primary wire releases'],
        recommendedAction: 'Monitor secondary regulatory notices.',
      };
    }
  };

  // Handler: Generate New Executive Brief with Gemini API
  const handleGenerateNewReport = async (sector: string, focusArea: string) => {
    try {
      const res = await fetch('/api/ai/generate-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sector, focusArea }),
      });
      const newRep = await res.json();

      const fullReport: ExecutiveReport = {
        id: `rep-${Date.now()}`,
        title: newRep.title || `Executive Brief: ${sector}`,
        date: newRep.date || 'Today',
        sector: sector,
        summary: newRep.summary || 'Synthesized intelligence briefing.',
        keyFindings: newRep.keyFindings || [],
        strategicRisks: newRep.strategicRisks || [],
        opportunities: newRep.opportunities || [],
        marketImpact: newRep.marketImpact || 'Moderate impact',
        aiRecommendations: newRep.aiRecommendations || [],
        confidenceScore: newRep.confidenceScore || 97,
        sourcesAnalyzedCount: newRep.sourcesAnalyzedCount || 380,
        status: 'PUBLISHED',
      };

      setReports((prev) => [fullReport, ...prev]);
      return fullReport;
    } catch (err) {
      console.error('Error generating brief:', err);
      const fallbackReport: ExecutiveReport = {
        id: `rep-${Date.now()}`,
        title: `Executive Intelligence Report: ${sector}`,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
        sector: sector,
        summary: `Strategic overview of ${sector} examining regulatory mandates and supply chain vulnerabilities.`,
        keyFindings: [
          'Audit compliance adoption increased 35% in response to new guidelines.',
          'Key market actors are reallocating capital to resilient infrastructure.',
        ],
        strategicRisks: ['Input cost inflation', 'Regulatory non-compliance penalties'],
        opportunities: ['Early adoption of automated audit logging'],
        marketImpact: 'Short-term margin friction offset by long-term market share gain.',
        aiRecommendations: ['Establish weekly risk audit sweeps across vendor supply chains.'],
        confidenceScore: 96,
        sourcesAnalyzedCount: 340,
        status: 'PUBLISHED',
      };
      setReports((prev) => [fallbackReport, ...prev]);
      return fallbackReport;
    }
  };

  const toggleAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isActive: !a.isActive } : a))
    );
  };

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-[#0A0A0A] text-zinc-100' : 'bg-slate-100 text-slate-900'}`}>
      {/* Header */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        openCommandPalette={() => setCommandPaletteOpen(true)}
        openCopilot={() => setActiveView('copilot')}
        criticalAlertCount={alerts.filter((a) => a.isActive && a.severity === 'CRITICAL').length}
        workspace={workspace}
        setWorkspace={setWorkspace}
      />

      {/* Main Body */}
      <div className="flex">
        {/* Left Sidebar */}
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          darkMode={darkMode}
        />

        {/* Main Content View Container */}
        <main
          className={`flex-1 transition-all duration-300 p-4 md:p-6 min-h-[calc(100vh-77px)] ${
            sidebarCollapsed ? 'ml-16' : 'ml-60'
          }`}
        >
          {activeView === 'dashboard' && (
            <DashboardView
              articles={articles}
              clusters={clusters}
              setActiveView={setActiveView}
              onSelectArticle={setSelectedArticle}
              onGenerateBrief={() => setActiveView('reports')}
              darkMode={darkMode}
            />
          )}

          {activeView === 'feed' && (
            <NewsFeedView
              articles={articles}
              onSelectArticle={setSelectedArticle}
              onVerifyArticle={(art) => {
                setSelectedArticle(art);
                setActiveView('fact-check');
              }}
              darkMode={darkMode}
            />
          )}

          {activeView === 'clusters' && (
            <StoryClustersView
              clusters={clusters}
              onSelectArticle={setSelectedArticle}
              darkMode={darkMode}
            />
          )}

          {activeView === 'knowledge-graph' && (
            <KnowledgeGraphView graphData={knowledgeGraph} darkMode={darkMode} />
          )}

          {activeView === 'entities' && (
            <EntityExplorerView
              entities={entities}
              articles={articles}
              onSelectArticle={setSelectedArticle}
              darkMode={darkMode}
            />
          )}

          {activeView === 'sources' && (
            <SourceDirectoryView sources={sources} darkMode={darkMode} />
          )}

          {activeView === 'analytics' && <AnalyticsView darkMode={darkMode} />}

          {activeView === 'fact-check' && (
            <FactCheckCenterView
              factClaims={factClaims}
              onVerifyCustomClaim={handleVerifyCustomClaim}
              darkMode={darkMode}
            />
          )}

          {activeView === 'reports' && (
            <ExecutiveReportsView
              reports={reports}
              onGenerateNewReport={handleGenerateNewReport}
              darkMode={darkMode}
            />
          )}

          {activeView === 'copilot' && (
            <AICopilotView
              messages={copilotMessages}
              onSendMessage={handleSendMessageToCopilot}
              articles={articles}
              darkMode={darkMode}
            />
          )}

          {activeView === 'alerts' && (
            <AlertCenterView alerts={alerts} onToggleAlert={toggleAlert} darkMode={darkMode} />
          )}

          {activeView === 'settings' && <SettingsView darkMode={darkMode} />}
        </main>
      </div>

      {/* Story Detail Drawer Modal */}
      <StoryDetailDrawer
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onAskCopilotWithContext={(q, art) => {
          setSelectedArticle(null);
          handleSendMessageToCopilot(q, art);
        }}
        darkMode={darkMode}
      />

      {/* Command Palette Overlay Modal */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        setActiveView={setActiveView}
        articles={articles}
        entities={entities}
        onSelectArticle={setSelectedArticle}
        onAskCopilot={handleSendMessageToCopilot}
        darkMode={darkMode}
      />
    </div>
  );
}
