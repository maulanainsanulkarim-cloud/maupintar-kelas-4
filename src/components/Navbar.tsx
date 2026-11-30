import React from 'react';
import { BookOpen, History, Home, Printer, ShieldCheck } from 'lucide-react';

export type AppView = 'home' | 'study' | 'exam' | 'result' | 'history' | 'teacher';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onPrintAllMaterials: () => void;
  isPrintingAll?: boolean;
  examActive: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onPrintAllMaterials,
  isPrintingAll = false,
  examActive,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#181a1f] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => !examActive && onNavigate('home')}
          disabled={examActive}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#ffd84d] disabled:cursor-not-allowed"
        >
          <div className="w-9 h-9 bg-white border-2 border-[#ffd84d] flex items-center justify-center overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/logo_maupintar_282e2273.png"
              alt="Logo MauPintar Bimbingan Belajar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
          <span className="font-pixel text-sm sm:text-base tracking-tight text-[#ffd84d] whitespace-nowrap shrink-0">
            SAS PINTAR · MAUPINTAR
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('home')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              currentView === 'home'
                ? 'text-[#ffd84d] border-[#ffd84d]'
                : 'text-slate-300 border-transparent hover:text-white'
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            <Home className="w-4 h-4" />
            <span>Beranda</span>
          </button>
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('study')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              currentView === 'study'
                ? 'text-[#ffd84d] border-[#ffd84d]'
                : 'text-slate-300 border-transparent hover:text-white'
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Materi Inti</span>
          </button>
          <button
            type="button"
            disabled={examActive || isPrintingAll}
            onClick={onPrintAllMaterials}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 border-transparent text-slate-300 hover:text-[#ffd84d] hover:border-[#ffd84d] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Printer className="w-4 h-4" />
            <span>{isPrintingAll ? 'Menyiapkan PDF...' : 'Print Out Materi'}</span>
          </button>
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('history')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              currentView === 'history'
                ? 'text-[#ffd84d] border-[#ffd84d]'
                : 'text-slate-300 border-transparent hover:text-white'
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            <History className="w-4 h-4" />
            <span>Riwayat Nilai</span>
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('teacher')}
            className="btn-block-gold px-3.5 py-2 text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Panel Guru</span>
          </button>
        </div>
      </div>

      {/* Mobile Compact Nav */}
      {!examActive && (
        <div className="md:hidden border-t border-slate-800 px-4 py-2 flex items-center justify-around bg-[#14161a] text-xs font-semibold">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`py-1 px-2 whitespace-nowrap ${currentView === 'home' ? 'text-[#ffd84d]' : 'text-slate-300'}`}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => onNavigate('study')}
            className={`py-1 px-2 whitespace-nowrap ${currentView === 'study' ? 'text-[#ffd84d]' : 'text-slate-300'}`}
          >
            Materi Inti
          </button>
          <button
            type="button"
            disabled={isPrintingAll}
            onClick={onPrintAllMaterials}
            className="py-1 px-2 whitespace-nowrap text-[#80ff5c] disabled:opacity-40"
          >
            {isPrintingAll ? 'Cetak...' : 'Print Out'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('history')}
            className={`py-1 px-2 whitespace-nowrap ${currentView === 'history' ? 'text-[#ffd84d]' : 'text-slate-300'}`}
          >
            Riwayat
          </button>
        </div>
      )}

      {/* Minecraft Grass & Dirt Pixel Terrain Strip */}
      <div className="mc-grass-strip w-full" aria-hidden="true" />
    </header>
  );
};
