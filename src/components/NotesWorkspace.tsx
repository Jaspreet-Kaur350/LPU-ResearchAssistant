'use client';

import React, { useState } from 'react';
import { StickyNote, Plus, Trash2, Edit3, Search, Tag, Download, Save, Folder, Sparkles, Check, X } from 'lucide-react';
import { Note } from '@/types';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import confetti from 'canvas-confetti';

interface NotesWorkspaceProps {
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
}

export const NotesWorkspace: React.FC<NotesWorkspaceProps> = ({ notes, setNotes }) => {
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [activeNote, setActiveNote] = useState<Note | null>(notes[0] || null);

  // Note form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [project, setProject] = useState('General');
  const [tagsInput, setTagsInput] = useState('');

  const handleOpenCreate = () => {
    setActiveNote(null);
    setTitle('');
    setContent('');
    setProject('LPU Seed Grant 2026');
    setTagsInput('Literature, Deep Learning');
    setIsEditing(true);
  };

  const handleOpenEdit = (note: Note) => {
    setActiveNote(note);
    setTitle(note.title);
    setContent(note.content);
    setProject(note.project);
    setTagsInput(note.tags.join(', '));
    setIsEditing(true);
  };

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const tagsArray = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const newNoteObj: Note = {
      id: activeNote ? activeNote.id : `note-${Date.now()}`,
      user_email: 'scholar@lpu.in',
      title,
      content,
      tags: tagsArray,
      project,
      created_at: activeNote ? activeNote.created_at : new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    if (isSupabaseConfigured() && supabase) {
      try {
        if (activeNote) {
          await supabase.from('notes').update({
            title,
            content,
            tags: tagsArray,
            project,
            updated_at: new Date().toISOString()
          }).eq('id', activeNote.id);
        } else {
          await supabase.from('notes').insert([{
            user_email: 'scholar@lpu.in',
            title,
            content,
            tags: tagsArray,
            project
          }]);
        }
      } catch (e) {}
    }

    if (activeNote) {
      setNotes((prev) => prev.map((n) => (n.id === activeNote.id ? newNoteObj : n)));
    } else {
      setNotes((prev) => [newNoteObj, ...prev]);
      try {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
      } catch (e) {}
    }

    setActiveNote(newNoteObj);
    setIsEditing(false);
  };

  const handleDeleteNote = async (id: string) => {
    if (!confirm('Are you sure you want to delete this research note?')) return;

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from('notes').delete().eq('id', id);
      } catch (e) {}
    }

    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (activeNote?.id === id) {
      setActiveNote(null);
    }
  };

  const handleDownloadNote = (note: Note) => {
    const text = `# ${note.title}\nProject: ${note.project}\nTags: ${note.tags.join(', ')}\nDate: ${note.created_at}\n\n${note.content}`;
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${note.title.toLowerCase().replace(/\s+/g, '_')}.md`;
    link.click();
  };

  const allTags = Array.from(new Set(['All', ...notes.flatMap((n) => n.tags)]));

  const filteredNotes = notes.filter((n) => {
    const matchesTag = selectedTag === 'All' || n.tags.includes(selectedTag);
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.project.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 p-8 rounded-3xl border border-slate-800 text-white shadow-xl space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-rose-400">
          <StickyNote className="w-4 h-4" />
          <span>RESEARCH NOTEBOOK & MARKDOWN SYNTHESIS</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">Research Notes Workspace</h2>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Organize your literature reviews, experiment protocols, and grant ideas into tagged markdown notes. Syncs directly with Supabase Cloud.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Notes List Sidebar */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-3xl p-5 text-white space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm">Notes Library</h3>
            <button
              onClick={handleOpenCreate}
              className="flex items-center space-x-1 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>New Note</span>
            </button>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes..."
              className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-400"
            />
          </div>

          {/* Tag filters */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all ${
                  selectedTag === tag
                    ? 'bg-rose-600 text-white font-bold'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Note items list */}
          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {filteredNotes.length > 0 ? (
              filteredNotes.map((note) => {
                const isSelected = activeNote?.id === note.id && !isEditing;
                return (
                  <div
                    key={note.id}
                    onClick={() => {
                      setActiveNote(note);
                      setIsEditing(false);
                    }}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                      isSelected
                        ? 'bg-gradient-to-r from-rose-950/40 to-pink-950/20 border-rose-500/50 shadow-md'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-rose-400 font-semibold uppercase tracking-wider flex items-center space-x-1">
                        <Folder className="w-3 h-3" />
                        <span>{note.project}</span>
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {new Date(note.created_at).toLocaleDateString()}
                      </span>
                    </div>

                    <h4 className="font-bold text-xs text-white truncate">{note.title}</h4>

                    <div className="flex flex-wrap gap-1">
                      {note.tags.map((t) => (
                        <span key={t} className="bg-slate-800 text-slate-300 text-[10px] px-1.5 py-0.2 rounded-md">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-10 text-xs text-slate-500">
                No notes found. Create a new note to get started.
              </div>
            )}
          </div>
        </div>

        {/* Right Note Detail / Editor View */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-4">
          
          {isEditing ? (
            /* Note Form Editor */
            <form onSubmit={handleSaveNote} className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-base flex items-center space-x-2">
                  <Edit3 className="w-4 h-4 text-rose-400" />
                  <span>{activeNote ? 'Edit Research Note' : 'Create New Research Note'}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Note Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="e.g. Literature Review Synthesis"
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Project Name</label>
                  <input
                    type="text"
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    placeholder="e.g. LPU Seed Grant 2026"
                    className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tags (Comma-separated)</label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="Literature, Protocol, AI"
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Note Content (Markdown supported)</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={14}
                  required
                  placeholder="Write your research notes, findings, equations, or protocol..."
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white font-mono placeholder-slate-500 focus:outline-none focus:border-rose-400"
                ></textarea>
              </div>

              <div className="flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white rounded-xl text-xs font-bold shadow-lg flex items-center space-x-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Note</span>
                </button>
              </div>
            </form>
          ) : activeNote ? (
            /* Note Display View */
            <div className="space-y-4">
              <div className="flex items-start justify-between border-b border-slate-800 pb-3 gap-2">
                <div>
                  <span className="text-xs text-rose-400 font-bold uppercase tracking-wider block">
                    {activeNote.project}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">{activeNote.title}</h3>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleOpenEdit(activeNote)}
                    className="p-2 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl transition-colors"
                    title="Edit Note"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDownloadNote(activeNote)}
                    className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition-colors"
                    title="Export Markdown"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteNote(activeNote.id)}
                    className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-red-400 rounded-xl transition-colors"
                    title="Delete Note"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 text-xs">
                {activeNote.tags.map((t) => (
                  <span key={t} className="bg-rose-500/10 text-rose-300 border border-rose-500/20 px-2.5 py-0.5 rounded-full font-medium">
                    #{t}
                  </span>
                ))}
              </div>

              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 font-sans text-xs sm:text-sm text-slate-200 whitespace-pre-line leading-relaxed min-h-[300px]">
                {activeNote.content}
              </div>
            </div>
          ) : (
            <div className="text-center py-24 text-slate-500 space-y-3">
              <StickyNote className="w-12 h-12 text-slate-700 mx-auto" />
              <h4 className="text-base font-bold text-slate-400">Select or Create a Note</h4>
              <p className="text-xs text-slate-500">Pick a note from the left sidebar to view or edit details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
