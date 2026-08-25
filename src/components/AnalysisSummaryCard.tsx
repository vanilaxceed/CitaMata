import React from 'react';
import { Target, TrendingUp, Award, BookOpen, CheckCircle, Share2, FileDown, Sparkles } from 'lucide-react';
import { RecommendationResult } from '../types';

interface AnalysisSummaryCardProps {
  data: RecommendationResult;
  onExportMarkdown: () => void;
}

export const AnalysisSummaryCard: React.FC<AnalysisSummaryCardProps> = ({
  data,
  onExportMarkdown,
}) => {
  const totalSks = data.courses.reduce((acc, c) => acc + (c.sks || 0), 0);
  const wajibCount = data.courses.filter((c) => c.category?.toLowerCase().includes('wajib')).length;
  const pilihanCount = data.courses.length - wajibCount;

  return (
    <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm space-y-6">
      
      {/* Top Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b-2 border-slate-100">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
              <Target className="w-3.5 h-3.5 text-blue-600" />
              Target Jalur Karir
            </span>
            {data.isSample && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                Mode Demo Cerdas
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {data.careerTitle}
          </h2>
        </div>

        {/* Match Score & SKS Counter Bento Stat */}
        <div className="flex items-center gap-4 bg-slate-50 p-3.5 rounded-2xl border-2 border-slate-200/80 self-start lg:self-auto shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 flex flex-col items-center justify-center text-white shadow-md shadow-blue-200">
              <span className="text-xl font-black leading-none">{data.careerMatchScore}%</span>
              <span className="text-[9px] uppercase font-bold tracking-wider mt-1">Match</span>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Kesesuaian Industri</p>
              <p className="text-[11px] text-slate-500 font-medium">Relevansi Pasar Global</p>
            </div>
          </div>

          <div className="h-10 w-px bg-slate-200 mx-1"></div>

          <div className="text-right">
            <div className="text-lg font-black text-blue-600">{totalSks} SKS</div>
            <div className="text-[11px] text-slate-500 font-semibold">
              {wajibCount} Wajib • {pilihanCount} Pilihan
            </div>
          </div>
        </div>
      </div>

      {/* Analysis text & Industry Trends Bento Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Academic analysis */}
        <div className="md:col-span-2 space-y-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-blue-600" />
              Analisis Kurikulum & Prospek Akademik
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              {data.analysisSummary}
            </p>
          </div>

          {data.tipsForSuccess && data.tipsForSuccess.length > 0 && (
            <div className="bg-blue-50/60 border-2 border-blue-100 rounded-2xl p-4">
              <span className="text-xs font-bold text-blue-900 block mb-2">
                💡 Kiat Sukses Mahasiswa:
              </span>
              <ul className="space-y-1.5">
                {data.tipsForSuccess.slice(0, 2).map((tip, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Industry Trends Card */}
        <div className="bg-slate-50 border-2 border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              Tren Industri 3-5 Tahun ke Depan
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {data.industryTrends}
            </p>
          </div>

          <div className="pt-4 mt-4 border-t-2 border-slate-200 flex items-center justify-between">
            <button
              onClick={onExportMarkdown}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              Download Ringkasan (.md)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

