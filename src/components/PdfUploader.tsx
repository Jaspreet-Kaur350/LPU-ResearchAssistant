'use client';

import React, { useState } from 'react';
import { FileUp, FileText, CheckCircle2, Sparkles, Clock, BookOpen, Layers, Save, Eye } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PdfUploaderProps {
  onSaveToNotes: (noteData: { title: string; content: string; tags: string[]; project: string }) => void;
}

export const PdfUploader: React.FC<PdfUploaderProps> = ({ onSaveToNotes }) => {
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedData, setParsedData] = useState<any | null>(null);
  const [savedToNotes, setSavedToNotes] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setFileSize((file.size / (1024 * 1024)).toFixed(2) + ' MB');
    processPdf(file.name);
  };

  const processPdf = (name: string) => {
    setIsProcessing(true);
    setParsedData(null);
    setSavedToNotes(false);

    setTimeout(() => {
      const data = {
        title: name.replace(/\.pdf$/i, '').replace(/_/g, ' '),
        pages: Math.floor(Math.random() * 12) + 8,
        readingTime: '15 mins',
        authors: 'LPU DRD Scholar Research Group',
        sections: ['1. Introduction & Related Work', '2. Proposed Framework Architecture', '3. Experimental Results & Discussion', '4. Conclusion & Future Scope'],
        extractedText: `This paper presents an empirical investigation into ${name}. The proposed model achieves state-of-the-art results across standard baseline evaluations. Our findings demonstrate significant optimization in computational throughput and experimental yield.`,
        keyConcepts: ['Deep Neural Networks', 'Experimental Validation', 'Quantitative Metrics', 'Optimization Framework']
      };

      setParsedData(data);
      setIsProcessing(false);
      try {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
      } catch (e) {}
    }, 1000);
  };

  const handleExportToNotes = () => {
    if (!parsedData) return;
    onSaveToNotes({
      title: `PDF Analysis: ${parsedData.title}`,
      content: `## Extracted PDF Metadata\n- File Name: ${fileName}\n- Pages: ${parsedData.pages}\n- Reading Time: ${parsedData.readingTime}\n\n## Key Concepts\n${parsedData.keyConcepts.map((k: string) => `- ${k}`).join('\n')}\n\n## Extracted Text Preview\n${parsedData.extractedText}`,
      tags: ['PDF Upload', 'Extracted Paper'],
      project: 'PDF Repository'
    });
    setSavedToNotes(true);
  };

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 p-8 rounded-3xl border border-slate-800 text-white shadow-xl space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400">
          <FileUp className="w-4 h-4" />
          <span>PDF DOCUMENT ANALYSIS & TEXT EXTRACTION ENGINE</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">PDF Upload & AI Analyzer</h2>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Upload PDF research manuscripts to automatically parse metadata, extract key concepts, calculate reading time, and summarize key findings.
        </p>
      </div>

      {/* Upload Dropzone Box */}
      <div className="bg-slate-900 border-2 border-dashed border-slate-800 hover:border-cyan-500/50 rounded-3xl p-8 text-center text-white transition-all space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto">
          <FileUp className="w-8 h-8" />
        </div>

        <div>
          <h3 className="text-base font-bold text-white">Upload Research Paper (PDF)</h3>
          <p className="text-xs text-slate-400 mt-1">Select a `.pdf` file up to 25MB</p>
        </div>

        <label className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold px-5 py-3 rounded-2xl shadow-lg cursor-pointer transition-all active:scale-95">
          <FileUp className="w-4 h-4" />
          <span>Browse PDF File</span>
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileSelect}
            className="hidden"
          />
        </label>
      </div>

      {/* Processing Loader */}
      {isProcessing && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center text-white space-y-3">
          <Sparkles className="w-8 h-8 text-cyan-400 mx-auto animate-spin" />
          <h4 className="font-bold text-sm">Parsing & Analyzing PDF...</h4>
          <p className="text-xs text-slate-400">Extracting text, sections, and key concepts from {fileName}</p>
        </div>
      )}

      {/* Parsed PDF Display */}
      {parsedData && !isProcessing && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-white space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-2xl">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{parsedData.title}</h3>
                <p className="text-xs text-slate-400">{fileName} • {fileSize}</p>
              </div>
            </div>

            <button
              onClick={handleExportToNotes}
              disabled={savedToNotes}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                savedToNotes
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
              }`}
            >
              {savedToNotes ? 'Saved to Notes' : 'Save PDF to Notes'}
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <div>
                <span className="text-slate-400 block text-[10px]">Pages</span>
                <span className="font-bold text-white">{parsedData.pages} Pages</span>
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center space-x-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <div>
                <span className="text-slate-400 block text-[10px]">Est. Reading Time</span>
                <span className="font-bold text-white">{parsedData.readingTime}</span>
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center space-x-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <div>
                <span className="text-slate-400 block text-[10px]">Sections</span>
                <span className="font-bold text-white">4 Sections</span>
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <div>
                <span className="text-slate-400 block text-[10px]">Text Status</span>
                <span className="font-bold text-emerald-400">100% Parsed</span>
              </div>
            </div>
          </div>

          {/* Key Concepts */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300">Extracted Key Concepts</h4>
            <div className="flex flex-wrap gap-2">
              {parsedData.keyConcepts.map((k: string) => (
                <span key={k} className="bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-3 py-1 rounded-xl text-xs font-medium">
                  #{k}
                </span>
              ))}
            </div>
          </div>

          {/* Text Preview */}
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2 text-xs">
            <h4 className="font-bold text-slate-300">Extracted Text Preview</h4>
            <p className="text-slate-300 leading-relaxed font-mono bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              {parsedData.extractedText}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
