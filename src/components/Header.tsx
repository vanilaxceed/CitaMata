import React from 'react';
import { Sparkles, Code2, GraduationCap, Compass, BookMarked, Layers } from 'lucide-react';

interface HeaderProps {
  activeTab: 'advisor' | 'roadmap' | 'skills' | 'astro-code' | 'study-plan';
  setActiveTab: (tab: 'advisor' | 'roadmap' | 'skills' | 'astro-code' | 'study-plan') => void;
  savedCoursesCount: number;
  openStudyPlan: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  savedCoursesCount,
  openStudyPlan,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b-2 border-slate-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('advisor')}>
            <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-200">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tighter text-blue-600">
                  CitaMata<span className="text-slate-900">.</span>
                </span>
                <span className="hidden sm:inline-block px-3 py-1 text-xs font-bold bg-slate-100 text-slate-700 rounded-full border border-slate-200 shadow-xs">
                  Cloudflare Workers + Astro
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">
                Rancang masa depanmu lewat kurikulum yang tepat.
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-full border-2 border-slate-200">
            <button
              id="tab-advisor"
              onClick={() => setActiveTab('advisor')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'advisor'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Rekomendasi MK
            </button>
            <button
              id="tab-roadmap"
              onClick={() => setActiveTab('roadmap')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'roadmap'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Roadmap Semester
            </button>
            <button
              id="tab-skills"
              onClick={() => setActiveTab('skills')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'skills'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Kompetensi & Sertifikasi
            </button>
            <button
              id="tab-astro-code"
              onClick={() => setActiveTab('astro-code')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'astro-code'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 text-blue-500" />
              Source Code Astro
            </button>
          </nav>

          {/* Right Action: Badges & Saved Study Plan */}
          <div className="flex items-center gap-2.5">
            <div className="hidden lg:flex items-center gap-2">
              <span className="bg-blue-600 text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm shadow-blue-200">
                Powered by Gemini Pro
              </span>
            </div>
            
            <button
              id="open-study-plan-btn"
              onClick={openStudyPlan}
              className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-slate-50 border-2 border-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer shadow-sm hover:border-blue-400"
              title="Lihat Rencana Studi Tersimpan"
            >
              <BookMarked className="w-4 h-4 text-blue-600" />
              <span className="hidden sm:inline">Rencana Studi</span>
              {savedCoursesCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-[20px] px-1.5 text-[10px] font-black rounded-full bg-blue-600 text-white shadow-xs">
                  {savedCoursesCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="flex md:hidden items-center justify-around py-2.5 border-t-2 border-slate-100 overflow-x-auto text-xs gap-1">
          <button
            onClick={() => setActiveTab('advisor')}
            className={`px-3 py-1.5 rounded-full font-bold transition-colors ${
              activeTab === 'advisor' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
            }`}
          >
            Rekomendasi
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`px-3 py-1.5 rounded-full font-bold transition-colors ${
              activeTab === 'roadmap' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
            }`}
          >
            Roadmap
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`px-3 py-1.5 rounded-full font-bold transition-colors ${
              activeTab === 'skills' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
            }`}
          >
            Kompetensi
          </button>
          <button
            onClick={() => setActiveTab('astro-code')}
            className={`px-3 py-1.5 rounded-full font-bold transition-colors ${
              activeTab === 'astro-code' ? 'bg-slate-900 text-white' : 'text-slate-600'
            }`}
          >
            Source Code
          </button>
        </div>
      </div>
    </header>
  );
};

