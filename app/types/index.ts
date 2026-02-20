export interface TeamMember {
  name: string;
  role: string;
  former: string;
  avatar: string;
}

export interface Signal {
  date: string;
  title: string;
  desc: string;
  type: 'Talent Signal' | 'Funding Signal' | 'IP Signal' | 'Partnership Signal' | 'Product Signal' | 'Regulatory Signal' | 'Clinical Signal' | 'Compliance Signal';
}

export interface FundingRound {
  amount: string;
  date: string;
}

export interface Company {
  id: string;
  name: string;
  domain: string;
  shortDesc: string;
  industry: string[];
  fundingStage: 'Pre-Seed' | 'Seed' | 'Series A' | 'Series B' | 'Series B+' | 'Series C+';
  lastRaised: FundingRound;
  employees: number;
  founded: number;
  location: string;
  valuation: string;
  totalRaised: string;
  badge: 'Trending' | 'Hot' | null;
  logoColor: string;
  logoInitial: string;
  overview: string;
  techStack: string[];
  team: TeamMember[];
  signals: Signal[];
  similarCompanies: string[];
}

export interface EnrichmentResult {
  companyId: string;
  fetchedAt: string;
  summary: string;
  whatTheyDo: string[];
  keywords: string[];
  derivedSignals: DerivedSignal[];
  sources: EnrichmentSource[];
  aiConfidence: number;
}

export interface DerivedSignal {
  icon: string;
  title: string;
  detail: string;
}

export interface EnrichmentSource {
  url: string;
  fetchedAt: string;
}

export interface SavedList {
  id: string;
  name: string;
  description: string;
  companyIds: string[];
  createdAt: string;
  updatedAt: string;
  type: 'list' | 'watchlist';
}

export interface SavedSearch {
  id: string;
  name: string;
  criteria: string;
  filters: Record<string, unknown>;
  resultCount: number;
  lastRun: string;
  autoUpdate: boolean;
  createdAt: string;
  heroImage?: string;
}

export interface Note {
  id: string;
  companyId: string;
  content: string;
  createdAt: string;
}
