'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, User, Sparkles, Copy, Check, Lightbulb, Code, BookOpen, GraduationCap, RefreshCw } from 'lucide-react';
import { ChatMessage } from '@/types';

export const AiChatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello! I am your **LPU Research Assistant Co-Pilot**. How can I assist your academic research today? 

I can assist with:
- **Paper Methodology & Experimental Design**
- **Statistical Test Selection (ANOVA, t-test, Mann-Whitney)**
- **LPU Seed Grant Proposal Writing & Scopus Incentives**
- **LaTeX Math & Table Generation**
- **Peer-Review Feedback Simulation**`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presets = [
    'Help outline my paper methodology section',
    'Which statistical test fits my 3-group experiment?',
    'How do I apply for LPU Seed Grant 2026?',
    'Review my abstract for IEEE Transactions standard',
    'Generate a LaTeX table for model accuracy comparison'
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let aiResponseText = '';
      let codeSnippet = undefined;

      const lower = query.toLowerCase();
      if (lower.includes('statistical test') || lower.includes('anova') || lower.includes('3-group')) {
        aiResponseText = `For comparing continuous metrics across 3 or more independent experimental groups:
1. **One-Way ANOVA**: Use if data meets normality assumptions (Shapiro-Wilk test, p > 0.05) and homogeneity of variances (Levene's test).
2. **Post-Hoc Test**: Follow up with **Tukey's HSD** (if sample sizes are equal) or **Games-Howell** (if variances are unequal).
3. **Non-Parametric Alternative**: If data is skewed, use the **Kruskal-Wallis test** followed by **Dunn's post-hoc test**.`;
      } else if (lower.includes('seed grant') || lower.includes('lpu grant')) {
        aiResponseText = `### LPU Seed Grant 2026-27 Guidelines:
- **Eligibility**: Full-time LPU faculty members and enrolled PhD scholars.
- **Grant Amount**: Up to ₹5,00,000 for interdisciplinary proposals.
- **Key Focus Areas**: AI in Healthcare/Agri, Renewable Microgrids, Green Nanocomposites, IPR filings.
- **Required Submission**: 5-page proposal detailing Objectives, Literature Gaps, Methodology, Expected Scopus Publications, and Itemized Budget.`;
      } else if (lower.includes('latex')) {
        aiResponseText = `Here is a clean LaTeX table template comparing baseline models for your paper:`;
        codeSnippet = `\\begin{table}[h]
\\centering
\\caption{Comparative Performance of Proposed Transformer Model against Baselines}
\\label{tab:results}
\\begin{tabular}{lcccc}
\\hline
\\textbf{Model Architecture} & \\textbf{Accuracy (\\%)} & \\textbf{Precision} & \\textbf{Recall} & \\textbf{F1-Score} \\\\ \\hline
ResNet-50 Baseline & 91.2 & 0.90 & 0.91 & 0.90 \\\\
Vision Transformer (ViT) & 95.8 & 0.94 & 0.95 & 0.94 \\\\
\\textbf{Proposed LPU-ViT (Ours)} & \\textbf{98.4} & \\textbf{0.98} & \\textbf{0.98} & \\textbf{0.98} \\\\ \\hline
\\end{tabular}
\\end{table}`;
      } else {
        aiResponseText = `Based on academic best practices and Scopus Q1 publication standards:

1. **Clear Problem Formulation**: Ensure your intro explicitly states the primary research gap within the first 2 paragraphs.
2. **Rigorous Baselines**: Compare your proposed method against at least 2-3 recent state-of-the-art benchmarks (2024-2025).
3. **Reproducibility**: Include exact hyperparameters, dataset splits, and hardware specs (e.g., NVIDIA RTX A6000 GPU).

How would you like to refine this further?`;
      }

      const aiMessage: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'ai',
        text: aiResponseText,
        codeSnippet,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 900);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 text-white shadow-xl space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-indigo-400">
          <Bot className="w-4 h-4" />
          <span>LPU RESEARCH AI CO-PILOT</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">AI Research Co-Pilot</h2>
        <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
          Interactive academic assistant for methodology formulation, statistical design, LaTeX coding, and LPU grant writing guidance.
        </p>
      </div>

      {/* Preset Prompts */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
        <Sparkles className="w-4 h-4 text-indigo-400 flex-shrink-0 ml-1" />
        {presets.map((p, i) => (
          <button
            key={i}
            onClick={() => handleSendMessage(p)}
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white rounded-xl whitespace-nowrap transition-colors"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 text-white flex flex-col h-[520px]">
        
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            const isCopied = copiedId === msg.id;

            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-2xl flex items-center justify-center flex-shrink-0 text-white shadow-md ${
                  isUser ? 'bg-orange-600' : 'bg-indigo-600'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className={`max-w-2xl space-y-2 rounded-2xl p-4 text-xs sm:text-sm ${
                  isUser
                    ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white font-medium rounded-tr-none'
                    : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-slate-800/60 pb-1 mb-1">
                    <span className="font-bold">{isUser ? 'You' : 'LPU AI Co-Pilot'}</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  <div className="whitespace-pre-wrap leading-relaxed">
                    {msg.text}
                  </div>

                  {msg.codeSnippet && (
                    <div className="mt-3 bg-slate-900 p-3 rounded-xl border border-slate-800 font-mono text-xs text-indigo-300 relative group">
                      <button
                        onClick={() => handleCopy(msg.id, msg.codeSnippet!)}
                        className="absolute top-2 right-2 p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-lg opacity-80 group-hover:opacity-100 transition-opacity"
                        title="Copy Code"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <pre className="overflow-x-auto">{msg.codeSnippet}</pre>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center space-x-3 text-xs text-slate-400 italic">
              <div className="w-8 h-8 rounded-2xl bg-indigo-600 flex items-center justify-center text-white">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <span>LPU AI is formulating response...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="pt-4 border-t border-slate-800 flex items-center gap-3"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask research questions, methodology feedback, or LaTeX code..."
            className="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || isTyping}
            className="px-5 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs rounded-2xl shadow-lg transition-all disabled:opacity-50 flex items-center space-x-1.5"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
