'use client';

import React, { useState } from 'react';
import { BookOpen, Copy, Check, Download, BookmarkPlus, Sparkles, RefreshCw } from 'lucide-react';
import { ReferenceItem } from '@/types';
import confetti from 'canvas-confetti';

interface CitationGeneratorProps {
  onAddReference: (ref: Omit<ReferenceItem, 'id' | 'created_at'>) => void;
}

export const CitationGenerator: React.FC<CitationGeneratorProps> = ({ onAddReference }) => {
  const [style, setStyle] = useState<'APA' | 'MLA' | 'IEEE' | 'Chicago' | 'Harvard' | 'BibTeX'>('APA');
  const [authors, setAuthors] = useState('Sharma, R., Kaur, A., & Kumar, S.');
  const [title, setTitle] = useState('Deep Transformer Networks for Early Crop Disease Detection using Hyperspectral UAV Imagery');
  const [journal, setJournal] = useState('IEEE Transactions on Geoscience and Remote Sensing');
  const [year, setYear] = useState('2025');
  const [volume, setVolume] = useState('63');
  const [issue, setIssue] = useState('4');
  const [pages, setPages] = useState('1021-1034');
  const [doi, setDoi] = useState('10.1109/TGRS.2025.3341892');
  const [url, setUrl] = useState('https://doi.org/10.1109/TGRS.2025.3341892');

  const [copied, setCopied] = useState(false);
  const [savedRef, setSavedRef] = useState(false);

  const formatCitation = () => {
    switch (style) {
      case 'APA':
        return `${authors} (${year}). ${title}. ${journal}, ${volume}${issue ? `(${issue})` : ''}, ${pages}.${doi ? ` https://doi.org/${doi}` : ''}`;
      case 'MLA':
        return `${authors}. "${title}." ${journal}, vol. ${volume}, no. ${issue}, ${year}, pp. ${pages}.`;
      case 'IEEE':
        return `${authors}, "${title}," ${journal}, vol. ${volume}, no. ${issue}, pp. ${pages}, ${year}.`;
      case 'Chicago':
        return `${authors}. "${title}." ${journal} ${volume}, no. ${issue} (${year}): ${pages}.`;
      case 'Harvard':
        return `${authors} (${year}) '${title}', ${journal}, ${volume}(${issue}), pp. ${pages}.`;
      case 'BibTeX':
        return `@article{sharma${year}deep,
  author = {${authors}},
  title = {${title}},
  journal = {${journal}},
  year = {${year}},
  volume = {${volume}},
  number = {${issue}},
  pages = {${pages}},
  doi = {${doi}}
}`;
      default:
        return '';
    }
  };

  const currentCitation = formatCitation();

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCitation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const filename = style === 'BibTeX' ? 'citation.bib' : 'citation.txt';
    const blob = new Blob([currentCitation], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  const handleSaveToReference = () => {
    onAddReference({
      user_email: 'scholar@lpu.in',
      title,
      authors,
      journal,
      year: parseInt(year) || 2025,
      volume,
      issue,
      pages,
      doi,
      url,
      citation_style: style,
      folder: 'Citation Generator'
    });
    setSavedRef(true);
    try {
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
    } catch (e) {}
  };

  return (
    <div className="space-y-8">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 p-8 rounded-3xl border border-slate-800 text-white shadow-xl space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
          <BookOpen className="w-4 h-4" />
          <span>MULTI-FORMAT ACADEMIC CITATION ENGINE</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">Citation & BibTeX Generator</h2>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Instantly format citations according to APA 7th, MLA 9th, IEEE, Chicago, Harvard, or BibTeX standard. Copy to clipboard or export directly into your Reference Manager.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Inputs */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-4">
          <h3 className="text-lg font-bold border-b border-slate-800 pb-3 flex items-center justify-between">
            <span>Metadata Input</span>
            <button
              onClick={() => {
                setAuthors('Verma, P., & Singh, H.');
                setTitle('Synthesis and Evaluation of Green Nanocomposites for Wastewater Remediation');
                setJournal('ACS Sustainable Chemistry & Engineering');
                setYear('2024');
                setVolume('12');
                setIssue('8');
                setPages('3150-3162');
                setDoi('10.1021/acssuschemeng.4c08121');
              }}
              className="text-xs text-amber-400 hover:text-amber-300 flex items-center space-x-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Load Sample</span>
            </button>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="md:col-span-2">
              <label className="block text-slate-300 font-semibold mb-1">Article / Paper Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-300 font-semibold mb-1">Authors (Format: Last, F. M.)</label>
              <input
                type="text"
                value={authors}
                onChange={(e) => setAuthors(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-300 font-semibold mb-1">Journal / Conference Name</label>
              <input
                type="text"
                value={journal}
                onChange={(e) => setJournal(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Year</label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Volume</label>
              <input
                type="text"
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Issue / Number</label>
              <input
                type="text"
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Page Range</label>
              <input
                type="text"
                value={pages}
                onChange={(e) => setPages(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-300 font-semibold mb-1">DOI</label>
              <input
                type="text"
                value={doi}
                onChange={(e) => setDoi(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>
        </div>

        {/* Right Output */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Select Citation Style</label>
            <div className="flex flex-wrap gap-2">
              {(['APA', 'MLA', 'IEEE', 'Chicago', 'Harvard', 'BibTeX'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    style === s
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Rendered Citation Box */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3 font-mono text-xs text-slate-200 shadow-inner">
            <div className="flex items-center justify-between text-[11px] font-sans text-slate-400 pb-2 border-b border-slate-800">
              <span>Formatted Output ({style})</span>
              <span className="text-emerald-400">Ready to copy</span>
            </div>
            <p className="whitespace-pre-wrap leading-relaxed break-all text-emerald-300 font-medium">
              {currentCitation}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={handleCopy}
              className="flex items-center justify-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs py-2.5 rounded-xl border border-slate-700 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied!' : 'Copy Citation'}</span>
            </button>

            <button
              onClick={handleDownloadFile}
              className="flex items-center justify-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs py-2.5 rounded-xl border border-slate-700 transition-colors"
            >
              <Download className="w-4 h-4 text-amber-400" />
              <span>Download File</span>
            </button>

            <button
              onClick={handleSaveToReference}
              disabled={savedRef}
              className={`flex items-center justify-center space-x-1.5 text-xs font-bold py-2.5 rounded-xl transition-all ${
                savedRef
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md'
              }`}
            >
              {savedRef ? <Check className="w-4 h-4 text-emerald-400" /> : <BookmarkPlus className="w-4 h-4" />}
              <span>{savedRef ? 'Saved in Ref' : 'Save Reference'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
