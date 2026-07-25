'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  LogIn, 
  LogOut, 
  Download, 
  Search, 
  BookOpen, 
  FileText, 
  Sparkles, 
  FolderCheck, 
  Bot, 
  FileUp, 
  StickyNote, 
  BellRing,
  Menu,
  X,
  GraduationCap
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdminLoggedIn: boolean;
  adminEmail: string;
  onOpenAdminLogin: () => void;
  onAdminLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isAdminLoggedIn,
  adminEmail,
  onOpenAdminLogin,
  onAdminLogout
}) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstallable(false);
    }
    setDeferredPrompt(null);
  };

  const navItems = [
    { id: 'notices', label: 'University Notices', icon: BellRing, badge: 'Home' },
    { id: 'search', label: 'Literature Search', icon: Search },
    { id: 'summaries', label: 'Paper Summaries', icon: FileText },
    { id: 'citations', label: 'Citation Generator', icon: BookOpen },
    { id: 'gaps', label: 'Research Gaps', icon: Sparkles },
    { id: 'notes', label: 'Notes Workspace', icon: StickyNote },
    { id: 'pdf', label: 'PDF Analysis', icon: FileUp },
    { id: 'chatbot', label: 'AI Co-Pilot', icon: Bot, highlight: true },
    { id: 'references', label: 'Reference Manager', icon: FolderCheck },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Header */}
          <div className="flex items-center space-x-4 cursor-pointer" onClick={() => setActiveTab('notices')}>
            <div className="bg-white p-2 rounded-xl shadow-md flex items-center justify-center h-12 w-auto border border-slate-700">
              <img 
                src="https://www.lpu.in/images/logo/LPU-logo-dark.svg" 
                alt="LPU Logo" 
                className="h-8 w-auto object-contain"
                onError={(e) => {
                  // Fallback if SVG fails to load
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-500">
                  LPU Research Assistant
                </span>
                <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-2 py-0.5 rounded-full border border-orange-500/30 hidden md:inline-block">
                  Punjab, India
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                Lovely Professional University • Central Academic & Research Portal
              </p>
            </div>
          </div>

          {/* Desktop Right Side Controls */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* PWA Install Button */}
            {isInstallable && (
              <button
                onClick={handleInstallClick}
                className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-md transition-all transform hover:scale-105"
              >
                <Download className="w-4 h-4 animate-bounce" />
                <span>Install App</span>
              </button>
            )}

            {/* Admin Status / Auth Button */}
            {isAdminLoggedIn ? (
              <div className="flex items-center space-x-3 bg-slate-800/80 border border-slate-700 rounded-xl px-3.5 py-1.5">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    Admin ({adminEmail})
                  </span>
                </div>
                <button
                  onClick={onAdminLogout}
                  title="Logout Admin"
                  className="p-1 hover:bg-slate-700 rounded-md text-slate-400 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="flex items-center space-x-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-medium text-xs px-4 py-2 rounded-xl shadow-lg shadow-orange-950/30 transition-all border border-orange-500/30 active:scale-95"
              >
                <LogIn className="w-4 h-4" />
                <span>Admin Login</span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 lg:hidden">
            {isAdminLoggedIn ? (
              <button
                onClick={onAdminLogout}
                className="p-2 text-slate-300 hover:text-red-400 text-xs font-semibold flex items-center space-x-1 bg-slate-800 rounded-lg"
              >
                <LogOut className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onOpenAdminLogin}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-orange-600 rounded-lg flex items-center space-x-1"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Tab Bar */}
      <nav className="bg-slate-950/80 border-t border-slate-800/80 backdrop-blur-sm overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 flex space-x-1 sm:space-x-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md shadow-orange-950/40 ring-1 ring-orange-400/40 scale-105'
                    : item.highlight
                    ? 'bg-indigo-950/60 text-indigo-300 hover:bg-indigo-900/60 border border-indigo-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && !isActive && (
                  <span className="bg-orange-500/20 text-orange-400 text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
