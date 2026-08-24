export type ViewMode =
  | 'dashboard'
  | 'feed'
  | 'clusters'
  | 'knowledge-graph'
  | 'entities'
  | 'sources'
  | 'analytics'
  | 'fact-check'
  | 'reports'
  | 'copilot'
  | 'alerts'
  | 'settings';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type CredibilityTier = 'TIER_1_TRUSTED' | 'TIER_2_VERIFIED' | 'UNVERIFIED' | 'FLAGGED';

export type SentimentType = 'VERY_BULLISH' | 'BULLISH' | 'NEUTRAL' | 'BEARISH' | 'VERY_BEARISH';

export type BiasSpectrum = 'LEFT' | 'CENTER_LEFT' | 'CENTER' | 'CENTER_RIGHT' | 'RIGHT';

export type VerificationStatus =
  | 'VERIFIED'
  | 'PARTIALLY_VERIFIED'
  | 'UNVERIFIED'
  | 'CONTRADICTED'
  | 'DISINFORMATION_FLAG';

export interface EntityReference {
  id: string;
  name: string;
  category: 'PERSON' | 'COMPANY' | 'GOVERNMENT' | 'REGULATOR' | 'LOCATION' | 'TECH' | 'SECTOR';
  role?: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  fullContent?: string;
  source: string;
  sourceId: string;
  author?: string;
  timestamp: string;
  url: string;
  category: 'GEOPOLITICS' | 'TECHNOLOGY' | 'FINANCE' | 'ENERGY' | 'DEFENSE' | 'POLICY' | 'CYBERSECURITY';
  riskLevel: RiskLevel;
  credibilityTier: CredibilityTier;
  credibilityScore: number; // 0 - 100
  sentiment: SentimentType;
  sentimentScore: number; // -1.0 to 1.0
  bias: BiasSpectrum;
  keyEntities: EntityReference[];
  clusterId?: string;
  impactArea: string;
  location: string;
  language: string;
  factCheckStatus: VerificationStatus;
  evidenceCount: number;
  readTimeMinutes: number;
}

export interface StoryCluster {
  id: string;
  topic: string;
  headline: string;
  summary: string;
  articleCount: number;
  sourceCount: number;
  riskLevel: RiskLevel;
  dominantSentiment: SentimentType;
  biasDistribution: {
    left: number;
    center: number;
    right: number;
  };
  topEntities: EntityReference[];
  keyTakeaways: string[];
  timeline: {
    time: string;
    event: string;
    source: string;
  }[];
  articles: Article[];
  marketImpactScore: number; // 0 - 100
}

export interface EntityDossier {
  id: string;
  name: string;
  category: 'PERSON' | 'COMPANY' | 'GOVERNMENT' | 'REGULATOR' | 'LOCATION' | 'TECH' | 'SECTOR';
  description: string;
  influenceScore: number; // 0 - 100
  mentionCount24h: number;
  sentimentTrend: 'IMPROVING' | 'STABLE' | 'DETERIORATING';
  avgSentimentScore: number;
  riskRating: RiskLevel;
  relatedEntityIds: string[];
  recentArticleIds: string[];
  keyMetrics: { label: string; value: string }[];
}

export interface MediaSourceProfile {
  id: string;
  name: string;
  domain: string;
  country: string;
  credibilityScore: number; // 0 - 100
  biasScore: number; // -100 (Far Left) to +100 (Far Right)
  factualAccuracyRate: number; // percentage
  dailyArticleVolume: number;
  ownership: string;
  tier: CredibilityTier;
  primaryTopics: string[];
}

export interface KnowledgeNode {
  id: string;
  label: string;
  category: 'PERSON' | 'COMPANY' | 'GOVERNMENT' | 'REGULATOR' | 'LOCATION' | 'TECH' | 'EVENT';
  size: number;
  color?: string;
  risk: RiskLevel;
  mentions: number;
  sentiment: number;
}

export interface KnowledgeLink {
  source: string;
  target: string;
  relation: string;
  strength: number; // 1 - 5
  sentiment?: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
}

export interface ExecutiveReport {
  id: string;
  title: string;
  date: string;
  sector: string;
  summary: string;
  keyFindings: string[];
  strategicRisks: string[];
  opportunities: string[];
  marketImpact: string;
  aiRecommendations: string[];
  confidenceScore: number;
  sourcesAnalyzedCount: number;
  status: 'PUBLISHED' | 'DRAFT' | 'GENERATING';
}

export interface FactCheckClaim {
  id: string;
  claim: string;
  claimedBy: string;
  date: string;
  verdict: VerificationStatus;
  truthScore: number; // 0 - 100%
  rationale: string;
  supportingSources: { name: string; url: string; excerpt: string }[];
  opposingSources: { name: string; url: string; excerpt: string }[];
  aiAnalysisNotes: string;
}

export interface AlertRule {
  id: string;
  title: string;
  category: string;
  condition: string;
  severity: RiskLevel;
  isActive: boolean;
  triggerCount: number;
  lastTriggered: string;
  channels: ('SLACK' | 'EMAIL' | 'WEBHOOK' | 'SMS')[];
}

export interface CopilotMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: { title: string; source: string; url: string }[];
  structuredTable?: { headers: string[]; rows: string[][] };
  confidence?: number;
  isThinking?: boolean;
}

export interface FilterState {
  searchQuery: string;
  categories: string[];
  riskLevels: RiskLevel[];
  credibilityTiers: CredibilityTier[];
  sentiments: SentimentType[];
  biases: BiasSpectrum[];
  dateRange: '1h' | '24h' | '7d' | '30d' | 'all';
  minCredibilityScore: number;
  hasFactCheck: boolean;
}
