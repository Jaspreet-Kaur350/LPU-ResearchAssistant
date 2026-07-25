'use client';

import React, { useState } from 'react';
import { Search, Filter, ExternalLink, BookmarkPlus, Sparkles, BookOpen, Quote, Check, Calendar, User } from 'lucide-react';
import { Paper, ReferenceItem } from '@/types';
import { MOCK_PAPERS } from '@/lib/mockData';
import confetti from 'canvas-confetti';

interface LiteratureSearchProps {
  onSummarizePaper: (paper: Paper) => void;
  onAddReference: (ref: Omit<ReferenceItem, 'id' | 'created_at'>) => void;
}

export const LiteratureSearch: React.FC<LiteratureSearchProps> = ({
  onSummarizePaper,
  onAddReference
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedField, setSelectedField] = useState('All');
  const [minCitations, setMinCitations] = useState(0);
  const [savedPaperIds, setSavedPaperIds] = useState<string[]>([]);
  const [copiedPaperId, setCopiedPaperId] = useState<string | null>(null);

  const fields = ['All', 'Computer Science', 'Biotechnology', 'Electrical Engineering', 'Management & Education', 'Pharmacy'];

  const filteredPapers = MOCK_PAPERS.filter((paper) => {
    const matchesSearch =
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.abstract.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesField = selectedField === 'All' || paper.field_of_study === selectedField;
    const matchesCitations = paper.citations_count >= minCitations;

    return matchesSearch && matchesField && matchesCitations;
  });

  const handleSaveToReferenceManager = (paper: Paper) => {
    onAddReference({
      user_email: 'scholar@lpu.in',
      title: paper.title,
      authors: paper.authors,
      journal: paper.journal,
      year: paper.year,
      doi: paper.doi,
      url: paper.url,
      citation_style: 'APA',
      folder: 'Literature Search'
    });

    setSavedPaperIds((prev) => [...prev, paper.id]);
    try {
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
    } catch (e) {}
  };

  const handleQuickCopyCitation = (paper: Paper) => {
    const citation = `${paper.authors} (${paper.year}). ${paper.title}. ${paper.journal}. https://doi.org/${paper.doi || ''}`;
    navigator.clipboard.writeText(citation);
    setCopiedPaperId(paper.id);
    setTimeout(() => setCopiedPaperId(null), 2000);
  };

  return (
    <div className="space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 rounded-3xl border border-slate-800 text-white shadow-xl space-y-4">
        <div className="flex items-center space-x-2 text-xs font-bold text-amber-400">
          <Search className="w-4 h-4" />
          <span>SCOPUS & WEB OF SCIENCE INDEXED LITERATURE SEARCH</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">Academic Literature Search Engine</h2>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Discover high-impact research papers, peer-reviewed journals, and university conference proceedings. Export citations or generate AI paper summaries instantly.
        </p>

        {/* Big Search Input */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keywords, algorithms, authors, or research topics..."
              className="w-full pl-12 pr-4 py-3.5 bg-slate-950/90 border border-slate-700/80 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 shadow-inner"
            />
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={selectedField}
              onChange={(e) => setSelectedField(e.target.value)}
              className="px-4 py-3.5 bg-slate-950 border border-slate-700 rounded-2xl text-xs font-semibold text-white focus:outline-none focus:border-amber-400"
            >
              {fields.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Filter Stats Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 text-xs text-slate-300">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-amber-400" />
          <span>Showing <strong>{filteredPapers.length}</strong> peer-reviewed papers</span>
        </div>

        <div className="flex items-center space-x-3">
          <label className="flex items-center space-x-2">
            <span>Min Citations:</span>
            <input
              type="number"
              min="0"
              max="200"
              value={minCitations}
              onChange={(e) => setMinCitations(Number(e.target.value))}
              className="w-16 px-2 py-1 bg-slate-950 border border-slate-800 rounded-lg text-white text-center"
            />
          </label>
        </div>
      </div>

      {/* Search Results List */}
      <div className="space-y-4">
        {filteredPapers.length > 0 ? (
          filteredPapers.map((paper) => {
            const isSaved = savedPaperIds.includes(paper.id);
            const isCopied = copiedPaperId === paper.id;

            return (
              <div
                key={paper.id}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all hover:shadow-xl space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="bg-amber-500/10 text-amber-400 text-[11px] font-bold px-2.5 py-0.5 rounded-md border border-amber-500/20">
                      {paper.field_of_study}
                    </span>
                    <span className="text-slate-400 text-xs flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{paper.year}</span>
                    </span>
                  </div>

                  <span className="bg-slate-800 text-slate-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-slate-700">
                    Citations: {paper.citations_count}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white hover:text-amber-300 transition-colors leading-snug">
                  {paper.title}
                </h3>

                <p className="text-xs text-amber-400/90 font-medium flex items-center space-x-1">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>{paper.authors}</span>
                </p>

                <p className="text-slate-300 text-xs leading-relaxed line-clamp-3 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
                  {paper.abstract}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-slate-400 italic">
                    Published in: <strong>{paper.journal}</strong>
                  </span>

                  <div className="flex items-center space-x-2">
                    {/* Summarize Button */}
                    <button
                      onClick={() => onSummarizePaper(paper)}
                      className="flex items-center space-x-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold px-3 py-1.5 rounded-xl shadow transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Summarize with AI</span>
                    </button>

                    {/* Copy Citation */}
                    <button
                      onClick={() => handleQuickCopyCitation(paper)}
                      className="flex items-center space-x-1 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-xl border border-slate-700 transition-colors"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Quote className="w-3.5 h-3.5 text-slate-400" />}
                      <span>{isCopied ? 'Copied!' : 'Cite'}</span>
                    </button>

                    {/* Save to Reference Manager */}
                    <button
                      onClick={() => handleSaveToReferenceManager(paper)}
                      disabled={isSaved}
                      className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl transition-colors ${
                        isSaved
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                      }`}
                    >
                      {isSaved ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <BookmarkPlus className="w-3.5 h-3.5 text-slate-400" />}
                      <span>{isSaved ? 'Saved' : 'Save Reference'}</span>
                    </button>

                    {paper.url && (
                      <a
                        href={paper.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800 space-y-3">
            <Search className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-white">No research papers found</h3>
            <p className="text-xs text-slate-400">Try adjusting your keyword query or field filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};
