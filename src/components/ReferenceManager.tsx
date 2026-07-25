'use client';

import React, { useState } from 'react';
import { FolderCheck, Plus, Trash2, Download, Search, Folder, Copy, Check, ExternalLink, BookmarkPlus, X } from 'lucide-react';
import { ReferenceItem } from '@/types';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import confetti from 'canvas-confetti';

interface ReferenceManagerProps {
  references: ReferenceItem[];
  setReferences: React.Dispatch<React.SetStateAction<ReferenceItem[]>>;
}

export const ReferenceManager: React.FC<ReferenceManagerProps> = ({
  references,
  setReferences
}) => {
  const [selectedFolder, setSelectedFolder] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [authors, setAuthors] = useState('');
  const [journal, setJournal] = useState('');
  const [year, setYear] = useState('2025');
  const [doi, setDoi] = useState('');
  const [folder, setFolder] = useState('General');

  const handleAddReference = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !authors) return;

    const newRef: ReferenceItem = {
      id: `ref-${Date.now()}`,
      user_email: 'scholar@lpu.in',
      title,
      authors,
      journal,
      year: parseInt(year) || 2025,
      doi,
      citation_style: 'APA',
      folder,
      created_at: new Date().toISOString()
    };

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from('references').insert([{
          user_email: 'scholar@lpu.in',
          title,
          authors,
          journal,
          year: parseInt(year) || 2025,
          doi,
          citation_style: 'APA',
          folder
        }]);
      } catch (err) {}
    }

    setReferences((prev) => [newRef, ...prev]);
    setIsModalOpen(false);
    try {
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
    } catch (e) {}
  };

  const handleDeleteReference = async (id: string) => {
    if (!confirm('Are you sure you want to remove this reference?')) return;

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from('references').delete().eq('id', id);
      } catch (err) {}
    }

    setReferences((prev) => prev.filter((r) => r.id !== id));
  };

  const handleExportBibTeX = () => {
    const bibtexContent = references
      .map((r, i) => `@article{ref${i + 1},\n  author = {${r.authors}},\n  title = {${r.title}},\n  journal = {${r.journal || ''}},\n  year = {${r.year}},\n  doi = {${r.doi || ''}}\n}`)
      .join('\n\n');

    const blob = new Blob([bibtexContent], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'lpu_references.bib';
    link.click();
  };

  const folders = Array.from(new Set(['All', ...references.map((r) => r.folder)]));

  const filteredReferences = references.filter((r) => {
    const matchesFolder = selectedFolder === 'All' || r.folder === selectedFolder;
    const matchesSearch =
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.journal && r.journal.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFolder && matchesSearch;
  });

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950/40 to-slate-900 p-8 rounded-3xl border border-slate-800 text-white shadow-xl space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-teal-400">
          <FolderCheck className="w-4 h-4" />
          <span>PERSONAL ACADEMIC REFERENCE LIBRARY</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">Reference Manager</h2>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Manage saved citations, group references into custom project folders, and bulk export to BibTeX or RIS for LaTeX / EndNote / Mendeley integration.
        </p>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 text-white">
        <div className="flex items-center space-x-2">
          <Folder className="w-5 h-5 text-teal-400" />
          <span className="font-bold text-sm">Library Items ({filteredReferences.length})</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search references..."
              className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
            />
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3.5 py-2 rounded-xl border border-slate-700 transition-colors"
          >
            <Plus className="w-4 h-4 text-teal-400" />
            <span>Add Manual Reference</span>
          </button>

          <button
            onClick={handleExportBibTeX}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export BibTeX</span>
          </button>
        </div>
      </div>

      {/* Folder filter pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {folders.map((f) => (
          <button
            key={f}
            onClick={() => setSelectedFolder(f)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedFolder === f
                ? 'bg-teal-600 text-white shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* References Grid */}
      <div className="space-y-4">
        {filteredReferences.length > 0 ? (
          filteredReferences.map((ref) => (
            <div
              key={ref.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 text-white transition-all space-y-2"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="bg-teal-500/10 text-teal-300 border border-teal-500/20 text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                    {ref.folder}
                  </span>
                  <h3 className="font-bold text-base text-white mt-1.5">{ref.title}</h3>
                </div>

                <button
                  onClick={() => handleDeleteReference(ref.id)}
                  className="p-1.5 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800 transition-colors"
                  title="Remove Reference"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-amber-400 font-medium">{ref.authors} ({ref.year})</p>
              
              {ref.journal && (
                <p className="text-xs text-slate-400 italic">Journal: {ref.journal}</p>
              )}

              {ref.doi && (
                <p className="text-[11px] text-slate-500 font-mono">DOI: {ref.doi}</p>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800 space-y-3">
            <FolderCheck className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-white">No references in this folder</h3>
            <p className="text-xs text-slate-400">Save citations from Literature Search or add a manual reference.</p>
          </div>
        )}
      </div>

      {/* Add Reference Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-base flex items-center space-x-2">
                <BookmarkPlus className="w-4 h-4 text-teal-400" />
                <span>Add New Reference</span>
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddReference} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Authors</label>
                <input
                  type="text"
                  value={authors}
                  onChange={(e) => setAuthors(e.target.value)}
                  required
                  placeholder="Last, F. M."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-teal-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Journal</label>
                  <input
                    type="text"
                    value={journal}
                    onChange={(e) => setJournal(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Year</label>
                  <input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-teal-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">DOI</label>
                  <input
                    type="text"
                    value={doi}
                    onChange={(e) => setDoi(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Folder</label>
                  <input
                    type="text"
                    value={folder}
                    onChange={(e) => setFolder(e.target.value)}
                    placeholder="General"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-teal-400"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl font-bold"
                >
                  Save Reference
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
