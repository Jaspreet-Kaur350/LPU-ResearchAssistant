'use client';

import React, { useState } from 'react';
import { Sparkles, HelpCircle, Lightbulb, Compass, Award, ArrowRight, CheckCircle2, Search, BookOpen } from 'lucide-react';
import { ResearchGapResult } from '@/types';
import confetti from 'canvas-confetti';

interface ResearchGapProps {
  onSaveToNotes: (noteData: { title: string; content: string; tags: string[]; project: string }) => void;
}

export const ResearchGap: React.FC<ResearchGapProps> = ({ onSaveToNotes }) => {
  const [topic, setTopic] = useState('Deep Learning in Agriculture & Crop Disease Detection');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [gapResult, setGapResult] = useState<ResearchGapResult | null>(null);
  const [savedToNotes, setSavedToNotes] = useState(false);

  const sampleTopics = [
    'Deep Learning in Agriculture & Crop Disease Detection',
    'Green Nanocomposites for Heavy Metal Removal from Industrial Effluent',
    'Multi-Agent Reinforcement Learning for Hybrid Renewable Microgrids',
    'Generative AI Ethics & Academic Integrity in Higher Education'
  ];

  const handleAnalyzeGaps = (selectedTopic: string) => {
    setIsAnalyzing(true);
    setGapResult(null);
    setSavedToNotes(false);

    setTimeout(() => {
      const result: ResearchGapResult = {
        topic: selectedTopic,
        summary: `Analysis of current literature in "${selectedTopic}" reveals high concentration in baseline benchmarking, but significant unaddressed research gaps in real-time edge deployment, environmental noise tolerance, and interdisciplinary integration.`,
        identified_gaps: [
          'Lack of longitudinal field validation datasets across multi-season climate variations.',
          'Absence of lightweight neural architectures suitable for low-power microcontroller deployment.',
          'Insufficient comparative benchmarking across multi-vendor hardware sensors.'
        ],
        methodological_limitations: [
          'High dependence on synthetic synthetic data augmentation leading to domain shift failure.',
          'Omission of latency vs. power consumption trade-off evaluations in field conditions.'
        ],
        proposed_research_questions: [
          'How can quantised vision transformers achieve sub-10ms latency on low-power edge UAVs without sacrificing accuracy?',
          'What zero-shot transfer learning protocols reduce training data requirements for localized crop disease variants in Punjab?'
        ],
        lpu_grant_angle: `Interdisciplinary LPU Seed Grant Proposal: "Edge-AI Enabled Hyperspectral UAV System for Real-Time Precision Agriculture across Punjab Testbeds". Integrates CSE (Deep Learning) + Agriculture School (Agronomy field testing).`
      };

      setGapResult(result);
      setIsAnalyzing(false);
      try {
        confetti({ particleCount: 35, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}
    }, 800);
  };

  const handleExportToNotes = () => {
    if (!gapResult) return;
    onSaveToNotes({
      title: `Research Gap Analysis: ${gapResult.topic}`,
      content: `## Topic: ${gapResult.topic}\n\n### Identified Gaps\n${gapResult.identified_gaps.map((g) => `- ${g}`).join('\n')}\n\n### Proposed Questions\n${gapResult.proposed_research_questions.map((q) => `- ${q}`).join('\n')}\n\n### LPU Grant Angle\n${gapResult.lpu_grant_angle}`,
      tags: ['Research Gap', 'PhD Topic', 'Grant Proposal'],
      project: 'LPU Seed Grant 2026'
    });
    setSavedToNotes(true);
  };

  return (
    <div className="space-y-8">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 p-8 rounded-3xl border border-slate-800 text-white shadow-xl space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-purple-400">
          <Sparkles className="w-4 h-4" />
          <span>LITERATURE GAP & THESIS TOPIC DISCOVERY</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">Research Gap Identifier</h2>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Uncover unaddressed research questions, methodological limitations, and innovative thesis/grant proposal angles in your field of study.
        </p>
      </div>

      {/* Input Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-4">
        <h3 className="text-base font-bold flex items-center space-x-2">
          <Search className="w-4 h-4 text-purple-400" />
          <span>Enter Research Domain or Topic</span>
        </h3>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Nanoparticle synthesis for heavy metal removal..."
            className="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-400"
          />
          <button
            onClick={() => handleAnalyzeGaps(topic)}
            disabled={isAnalyzing || !topic}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-xs rounded-2xl shadow-lg transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {isAnalyzing ? (
              <span>Analyzing Literature Gaps...</span>
            ) : (
              <>
                <Compass className="w-4 h-4" />
                <span>Identify Gaps</span>
              </>
            )}
          </button>
        </div>

        {/* Preset Sample Topics */}
        <div className="pt-2">
          <span className="text-[11px] text-slate-400 font-semibold block mb-2">Try sample research topics:</span>
          <div className="flex flex-wrap gap-2">
            {sampleTopics.map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTopic(t);
                  handleAnalyzeGaps(t);
                }}
                className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300 rounded-xl transition-colors text-left"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Matrix */}
      {gapResult && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-6 animate-fadeIn">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <span className="bg-purple-500/20 text-purple-300 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-purple-500/30">
                GAP ANALYSIS MATRIX
              </span>
              <h3 className="text-xl font-bold mt-1 text-amber-300">{gapResult.topic}</h3>
            </div>

            <button
              onClick={handleExportToNotes}
              disabled={savedToNotes}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                savedToNotes
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
              }`}
            >
              {savedToNotes ? 'Saved to Notes' : 'Save Gap Analysis'}
            </button>
          </div>

          <p className="text-slate-300 text-xs sm:text-sm bg-slate-950 p-4 rounded-2xl border border-slate-800 leading-relaxed">
            {gapResult.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Identified Literature Gaps */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <h4 className="font-bold text-xs text-purple-400 flex items-center space-x-2">
                <HelpCircle className="w-4 h-4" />
                <span>UNADDRESSED LITERATURE GAPS</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {gapResult.identified_gaps.map((g, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <ArrowRight className="w-3.5 h-3.5 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Methodological Limitations */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <h4 className="font-bold text-xs text-pink-400 flex items-center space-x-2">
                <Lightbulb className="w-4 h-4" />
                <span>EXISTING METHODOLOGY LIMITATIONS</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {gapResult.methodological_limitations.map((m, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <ArrowRight className="w-3.5 h-3.5 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Proposed Research Questions */}
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h4 className="font-bold text-xs text-amber-400 flex items-center space-x-2">
              <BookOpen className="w-4 h-4" />
              <span>PROPOSED NOVEL RESEARCH QUESTIONS (FOR THESIS / JOURNAL)</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {gapResult.proposed_research_questions.map((q, i) => (
                <li key={i} className="flex items-start space-x-2 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="font-medium text-slate-200">{q}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* LPU Seed Grant Angle */}
          <div className="bg-gradient-to-br from-slate-950 via-amber-950/30 to-slate-950 p-5 rounded-2xl border border-amber-500/30 space-y-2">
            <h4 className="font-bold text-xs text-amber-400 flex items-center space-x-2">
              <Award className="w-4 h-4" />
              <span>LPU SEED GRANT PROPOSAL ANGLE</span>
            </h4>
            <p className="text-xs text-amber-100 leading-relaxed font-medium">
              {gapResult.lpu_grant_angle}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
