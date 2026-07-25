'use client';

import React from 'react';
import { ShieldCheck, Heart, ExternalLink, GraduationCap, Building2 } from 'lucide-react';
import { isSupabaseConfigured } from '@/lib/supabase';

export const Footer: React.FC = () => {
  const supabaseActive = isSupabaseConfigured();

  return (
    <footer className="mt-20 border-t border-slate-800/80 bg-slate-950 text-slate-400 text-xs py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* LPU Branding */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-2 rounded-xl shadow-md flex items-center justify-center h-10 w-auto border border-slate-700">
                <img 
                  src="https://www.lpu.in/images/logo/LPU-logo-dark.svg" 
                  alt="LPU Logo" 
                  className="h-7 w-auto object-contain"
                />
              </div>
              <div>
                <span className="font-extrabold text-base text-white">LPU Research Assistant</span>
                <p className="text-[11px] text-slate-400">Lovely Professional University, Punjab</p>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs max-w-md">
              Centralized academic platform empowering faculty, PhD scholars, and students with literature search, citation generation, AI paper summaries, and real-time university notices.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs tracking-wider uppercase">University Resources</h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a href="https://www.lpu.in" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                  <span>Official LPU Portal</span>
                </a>
              </li>
              <li>
                <a href="https://www.lpu.in/research" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                  <span>Division of Research (DRD)</span>
                </a>
              </li>
              <li>
                <a href="https://www.lpu.in/academics/phd.php" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                  <span>PhD Admissions & Regulations</span>
                </a>
              </li>
            </ul>
          </div>

          {/* System Status & Cloud */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs tracking-wider uppercase">System Architecture</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-2 bg-slate-900 p-2 rounded-xl border border-slate-800">
                <div className={`w-2.5 h-2.5 rounded-full ${supabaseActive ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></div>
                <span className="text-slate-300">
                  Supabase DB: {supabaseActive ? 'Connected (Live RLS)' : 'Local Offline Mode'}
                </span>
              </div>

              <div className="flex items-center space-x-2 bg-slate-900 p-2 rounded-xl border border-slate-800">
                <ShieldCheck className="w-4 h-4 text-orange-400" />
                <span className="text-slate-300">Admin Account: admin@lpu.in</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} Lovely Professional University (LPU). All Rights Reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Built with Next.js, Supabase, Tailwind CSS & PWA Support</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
