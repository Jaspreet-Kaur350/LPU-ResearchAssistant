export interface Notice {
  id: string;
  title: string;
  content: string;
  category: 'General' | 'Research Grants' | 'Publication Policy' | 'Ethics Committee' | 'Patent Filings' | 'Workshops' | 'PhD Defense';
  is_pinned: boolean;
  author_email: string;
  created_at: string;
  updated_at?: string;
}

export interface Paper {
  id: string;
  title: string;
  authors: string;
  abstract: string;
  journal: string;
  year: number;
  doi?: string;
  field_of_study: string;
  citations_count: number;
  url?: string;
  created_at?: string;
}

export interface Note {
  id: string;
  user_email: string;
  title: string;
  content: string;
  tags: string[];
  project: string;
  created_at: string;
  updated_at?: string;
}

export interface ReferenceItem {
  id: string;
  user_email: string;
  title: string;
  authors: string;
  journal?: string;
  year: number;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  url?: string;
  citation_style: 'APA' | 'MLA' | 'IEEE' | 'Chicago' | 'Harvard' | 'BibTeX';
  folder: string;
  created_at: string;
}

export interface ResearchGapResult {
  topic: string;
  summary: string;
  identified_gaps: string[];
  methodological_limitations: string[];
  proposed_research_questions: string[];
  lpu_grant_angle: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  codeSnippet?: string;
}
