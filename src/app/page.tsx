'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { AdminLoginModal } from '@/components/AdminLoginModal';
import { NoticesSection } from '@/components/NoticesSection';
import { LiteratureSearch } from '@/components/LiteratureSearch';
import { PaperSummaries } from '@/components/PaperSummaries';
import { CitationGenerator } from '@/components/CitationGenerator';
import { ResearchGap } from '@/components/ResearchGap';
import { NotesWorkspace } from '@/components/NotesWorkspace';
import { PdfUploader } from '@/components/PdfUploader';
import { AiChatbot } from '@/components/AiChatbot';
import { ReferenceManager } from '@/components/ReferenceManager';
import { Footer } from '@/components/Footer';

import { Notice, Paper, Note, ReferenceItem } from '@/types';
import { INITIAL_NOTICES, INITIAL_NOTES, INITIAL_REFERENCES } from '@/lib/mockData';

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>('notices');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState(false);

  // App Data State
  const [notices, setNotices] = useState<Notice[]>(INITIAL_NOTICES);
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [references, setReferences] = useState<ReferenceItem[]>(INITIAL_REFERENCES);
  const [selectedPaperForSummary, setSelectedPaperForSummary] = useState<Paper | null>(null);

  const handleAdminLoginSuccess = (email: string) => {
    setIsAdminLoggedIn(true);
    setAdminEmail(email);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setAdminEmail('');
  };

  const handleSummarizePaper = (paper: Paper) => {
    setSelectedPaperForSummary(paper);
    setActiveTab('summaries');
  };

  const handleAddReference = (refData: Omit<ReferenceItem, 'id' | 'created_at'>) => {
    const newRef: ReferenceItem = {
      ...refData,
      id: `ref-${Date.now()}`,
      created_at: new Date().toISOString()
    };
    setReferences((prev) => [newRef, ...prev]);
  };

  const handleAddNote = (noteData: { title: string; content: string; tags: string[]; project: string }) => {
    const newNote: Note = {
      id: `note-${Date.now()}`,
      user_email: 'scholar@lpu.in',
      title: noteData.title,
      content: noteData.content,
      tags: noteData.tags,
      project: noteData.project,
      created_at: new Date().toISOString()
    };
    setNotes((prev) => [newNote, ...prev]);
    setActiveTab('notes');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAdminLoggedIn={isAdminLoggedIn}
        adminEmail={adminEmail}
        onOpenAdminLogin={() => setIsAdminLoginModalOpen(true)}
        onAdminLogout={handleAdminLogout}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        
        {/* Homepage Notice Feed */}
        {activeTab === 'notices' && (
          <NoticesSection
            notices={notices}
            setNotices={setNotices}
            isAdminLoggedIn={isAdminLoggedIn}
            adminEmail={adminEmail}
            onOpenAdminLogin={() => setIsAdminLoginModalOpen(true)}
            onNavigateToTab={(tabId) => setActiveTab(tabId)}
          />
        )}

        {/* Literature Search */}
        {activeTab === 'search' && (
          <LiteratureSearch
            onSummarizePaper={handleSummarizePaper}
            onAddReference={handleAddReference}
          />
        )}

        {/* Paper Summaries */}
        {activeTab === 'summaries' && (
          <PaperSummaries
            initialPaper={selectedPaperForSummary}
            onSaveToNotes={handleAddNote}
          />
        )}

        {/* Citation Generator */}
        {activeTab === 'citations' && (
          <CitationGenerator
            onAddReference={handleAddReference}
          />
        )}

        {/* Research Gap Identifier */}
        {activeTab === 'gaps' && (
          <ResearchGap
            onSaveToNotes={handleAddNote}
          />
        )}

        {/* Notes Workspace */}
        {activeTab === 'notes' && (
          <NotesWorkspace
            notes={notes}
            setNotes={setNotes}
          />
        )}

        {/* PDF Analysis */}
        {activeTab === 'pdf' && (
          <PdfUploader
            onSaveToNotes={handleAddNote}
          />
        )}

        {/* AI Chatbot */}
        {activeTab === 'chatbot' && (
          <AiChatbot />
        )}

        {/* Reference Manager */}
        {activeTab === 'references' && (
          <ReferenceManager
            references={references}
            setReferences={setReferences}
          />
        )}

      </main>

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginModalOpen}
        onClose={() => setIsAdminLoginModalOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
