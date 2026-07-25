'use client';

import React, { useState, useEffect } from 'react';
import { 
  BellRing, 
  Pin, 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  Filter, 
  Calendar, 
  UserCheck, 
  Building2, 
  Sparkles,
  Award,
  BookOpenCheck,
  FileCheck2,
  CheckCircle,
  X
} from 'lucide-react';
import { Notice } from '@/types';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import confetti from 'canvas-confetti';

interface NoticesSectionProps {
  notices: Notice[];
  setNotices: React.Dispatch<React.SetStateAction<Notice[]>>;
  isAdminLoggedIn: boolean;
  adminEmail: string;
  onOpenAdminLogin: () => void;
  onNavigateToTab: (tabId: string) => void;
}

export const NoticesSection: React.FC<NoticesSectionProps> = ({
  notices,
  setNotices,
  isAdminLoggedIn,
  adminEmail,
  onOpenAdminLogin,
  onNavigateToTab
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);

  // Notice Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Notice['category']>('Research Grants');
  const [isPinned, setIsPinned] = useState(false);

  // Fetch notices from Supabase if configured
  useEffect(() => {
    async function loadNotices() {
      if (isSupabaseConfigured() && supabase) {
        try {
          const { data, error } = await supabase
            .from('notices')
            .select('*')
            .order('is_pinned', { ascending: false })
            .order('created_at', { ascending: false });

          if (!error && data && data.length > 0) {
            setNotices(data as Notice[]);
          }
        } catch (e) {
          console.log('Using initial notices data');
        }
      }
    }
    loadNotices();
  }, [setNotices]);

  const handleOpenAddModal = () => {
    setEditingNotice(null);
    setTitle('');
    setContent('');
    setCategory('Research Grants');
    setIsPinned(false);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (notice: Notice) => {
    setEditingNotice(notice);
    setTitle(notice.title);
    setContent(notice.content);
    setCategory(notice.category);
    setIsPinned(notice.is_pinned);
    setIsModalOpen(true);
  };

  const handleSaveNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newNoticeItem: Notice = {
      id: editingNotice ? editingNotice.id : `notice-${Date.now()}`,
      title,
      content,
      category,
      is_pinned: isPinned,
      author_email: adminEmail || 'admin@lpu.in',
      created_at: editingNotice ? editingNotice.created_at : new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    // Save to Supabase if available
    if (isSupabaseConfigured() && supabase) {
      try {
        if (editingNotice) {
          await supabase.from('notices').update({
            title,
            content,
            category,
            is_pinned: isPinned,
            updated_at: newDateISO()
          }).eq('id', editingNotice.id);
        } else {
          await supabase.from('notices').insert([{
            title,
            content,
            category,
            is_pinned: isPinned,
            author_email: adminEmail
          }]);
        }
      } catch (err) {
        console.error('Supabase write error, saved locally:', err);
      }
    }

    if (editingNotice) {
      setNotices((prev) => prev.map((n) => (n.id === editingNotice.id ? newNoticeItem : n)));
    } else {
      setNotices((prev) => [newNoticeItem, ...prev]);
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }

    setIsModalOpen(false);
  };

  function newDateISO() {
    return new Date().toISOString();
  }

  const handleDeleteNotice = async (id: string) => {
    if (!confirm('Are you sure you want to delete this university notice?')) return;

    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from('notices').delete().eq('id', id);
      } catch (err) {
        console.log('Error deleting notice from Supabase');
      }
    }

    setNotices((prev) => prev.filter((n) => n.id !== id));
  };

  const categories = ['All', 'Research Grants', 'Publication Policy', 'Ethics Committee', 'Patent Filings', 'Workshops', 'PhD Defense'];

  const filteredNotices = notices.filter((notice) => {
    const matchesCategory = selectedCategory === 'All' || notice.category === selectedCategory;
    const matchesSearch =
      notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10">
      
      {/* Hero Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 border border-slate-800 p-8 md:p-12 text-white shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute right-1/3 -top-10 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex items-center space-x-3">
            <span className="bg-orange-500/20 text-orange-400 text-xs font-bold px-3 py-1 rounded-full border border-orange-500/30 flex items-center space-x-1.5">
              <Building2 className="w-3.5 h-3.5" />
              <span>LOVELY PROFESSIONAL UNIVERSITY</span>
            </span>
            <span className="text-slate-400 text-xs font-medium">Division of Research & Development</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-amber-200">
            University Research Notices & Announcements
          </h1>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Welcome to the centralized portal for LPU faculty, PhD candidates, and post-graduate scholars. Access official university grant calls, publication policies, ethics guidelines, and cutting-edge research toolkits.
          </p>

          {/* Key Quick Stats */}
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
              <p className="text-xs text-slate-400">Total Publications</p>
              <p className="text-lg font-bold text-amber-400">12,450+</p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
              <p className="text-xs text-slate-400">Active Seed Grants</p>
              <p className="text-lg font-bold text-orange-400">₹2.5 Cr+</p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
              <p className="text-xs text-slate-400">Patents Filed</p>
              <p className="text-lg font-bold text-emerald-400">1,890+</p>
            </div>
            <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
              <p className="text-xs text-slate-400">Campus Scholars</p>
              <p className="text-lg font-bold text-indigo-400">4,500+</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Launchpad Buttons to Platform Tools */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span>Research Toolkit Quick Access</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {[
            { id: 'search', label: 'Search', icon: Search, color: 'from-blue-600 to-indigo-600' },
            { id: 'summaries', label: 'Summaries', icon: FileCheck2, color: 'from-amber-600 to-orange-600' },
            { id: 'citations', label: 'Citations', icon: BookOpenCheck, color: 'from-emerald-600 to-teal-600' },
            { id: 'gaps', label: 'Gaps', icon: Sparkles, color: 'from-purple-600 to-pink-600' },
            { id: 'notes', label: 'Notes', icon: Edit3, color: 'from-rose-600 to-red-600' },
            { id: 'pdf', label: 'PDF Parser', icon: FileCheck2, color: 'from-cyan-600 to-blue-600' },
            { id: 'chatbot', label: 'AI Chat', icon: Sparkles, color: 'from-indigo-600 to-violet-600' },
            { id: 'references', label: 'References', icon: Award, color: 'from-emerald-600 to-green-600' },
          ].map((tool) => {
            const IconComponent = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => onNavigateToTab(tool.id)}
                className="group relative overflow-hidden p-3.5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl text-left transition-all hover:scale-105 shadow-md"
              >
                <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-white mb-2 shadow-md group-hover:scale-110 transition-transform`}>
                  <IconComponent className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-slate-200 group-hover:text-white">{tool.label}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Notice Feed Controls */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
          <div>
            <div className="flex items-center space-x-2">
              <BellRing className="w-5 h-5 text-orange-400" />
              <h2 className="text-xl font-bold text-white">University Notice Feed</h2>
            </div>
            <p className="text-xs text-slate-400">
              Official updates added by LPU DRD Administration
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Bar */}
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notices..."
                className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
              />
            </div>

            {/* Admin Add Button */}
            {isAdminLoggedIn ? (
              <button
                onClick={handleOpenAddModal}
                className="flex items-center space-x-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Publish Notice</span>
              </button>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs px-3.5 py-2 rounded-xl border border-slate-700 transition-colors"
              >
                <UserCheck className="w-3.5 h-3.5 text-orange-400" />
                <span>Admin Login to Post</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          <Filter className="w-4 h-4 text-slate-400 flex-shrink-0 ml-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-orange-600 text-white font-semibold shadow-md'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Notices Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredNotices.length > 0 ? (
            filteredNotices.map((notice) => (
              <div
                key={notice.id}
                className={`relative group bg-slate-900/90 rounded-2xl p-6 border transition-all hover:shadow-xl ${
                  notice.is_pinned
                    ? 'border-orange-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-orange-950/20'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Notice Card Top Bar */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                      {notice.category}
                    </span>
                    {notice.is_pinned && (
                      <span className="bg-amber-500/20 text-amber-300 text-[11px] font-semibold px-2 py-0.5 rounded-md flex items-center space-x-1">
                        <Pin className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span>Pinned Notice</span>
                      </span>
                    )}
                  </div>

                  {/* Admin Controls */}
                  {isAdminLoggedIn && (
                    <div className="flex items-center space-x-1 bg-slate-950/80 p-1 rounded-lg border border-slate-800 opacity-90 group-hover:opacity-100">
                      <button
                        onClick={() => handleOpenEditModal(notice)}
                        title="Edit Notice"
                        className="p-1 hover:bg-slate-800 text-slate-400 hover:text-amber-400 rounded-md transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteNotice(notice.id)}
                        title="Delete Notice"
                        className="p-1 hover:bg-slate-800 text-slate-400 hover:text-red-400 rounded-md transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Title & Body */}
                <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:text-amber-300 transition-colors">
                  {notice.title}
                </h3>
                
                <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-4 whitespace-pre-line">
                  {notice.content}
                </p>

                {/* Card Footer */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{new Date(notice.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-slate-400">
                    <UserCheck className="w-3.5 h-3.5 text-orange-400" />
                    <span>By {notice.author_email}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800 space-y-3">
              <BellRing className="w-10 h-10 text-slate-600 mx-auto" />
              <h3 className="text-base font-bold text-white">No notices found</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                No university notices match your search or filter. Try clearing filters or post a new notice as administrator.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Admin Publish/Edit Notice Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 text-white space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold flex items-center space-x-2">
                <BellRing className="w-5 h-5 text-orange-400" />
                <span>{editingNotice ? 'Edit Notice' : 'Publish New University Notice'}</span>
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNotice} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Notice Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  placeholder="e.g. LPU Seed Grant Call 2026"
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="Research Grants">Research Grants</option>
                    <option value="Publication Policy">Publication Policy</option>
                    <option value="Ethics Committee">Ethics Committee</option>
                    <option value="Patent Filings">Patent Filings</option>
                    <option value="Workshops">Workshops</option>
                    <option value="PhD Defense">PhD Defense</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <label className="flex items-center space-x-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 w-full cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isPinned}
                      onChange={(e) => setIsPinned(e.target.checked)}
                      className="rounded border-slate-700 text-orange-600 focus:ring-orange-500"
                    />
                    <span className="text-xs font-medium text-slate-300">Pin to Top</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Notice Content</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  rows={5}
                  placeholder="Write full notice details, eligibility criteria, submission deadlines, etc."
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500"
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white rounded-xl text-xs font-bold shadow-lg"
                >
                  {editingNotice ? 'Update Notice' : 'Publish Notice Live'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
