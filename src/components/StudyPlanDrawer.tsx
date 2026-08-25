import React from 'react';
import { X, Trash2, Printer, Download, BookMarked, Sparkles, CheckCircle2, FileText } from 'lucide-react';
import { RecommendedCourse } from '../types';

interface StudyPlanDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedCourses: RecommendedCourse[];
  onRemoveCourse: (code: string) => void;
  onClearAll: () => void;
  careerTitle: string;
}

export const StudyPlanDrawer: React.FC<StudyPlanDrawerProps> = ({
  isOpen,
  onClose,
  savedCourses,
  onRemoveCourse,
  onClearAll,
  careerTitle,
}) => {
  if (!isOpen) return null;

  const totalSks = savedCourses.reduce((acc, c) => acc + (c.sks || 0), 0);

  const handleExportMarkdown = () => {
    let md = `# 🎓 Rencana Studi Mahasiswa (Personal Study Plan)\n`;
    md += `**Target Karir:** ${careerTitle || 'Umum'}\n`;
    md += `**Total SKS Dipilih:** ${totalSks} SKS\n`;
    md += `**Tanggal Dibuat:** ${new Date().toLocaleDateString('id-ID', { dateStyle: 'full' })}\n\n`;
    md += `## 📚 Daftar Mata Kuliah Pilihan:\n\n`;

    savedCourses.forEach((c, idx) => {
      md += `### ${idx + 1}. [${c.code}] ${c.name} (${c.sks} SKS)\n`;
      md += `- **Kategori:** ${c.category}\n`;
      md += `- **Rekomendasi:** ${c.recommendedSemester} | Tingkat: ${c.difficultyLevel}\n`;
      md += `- **Relevansi:** ${c.whyRelevant}\n`;
      if (c.projectIdea) {
        md += `- **Ide Proyek Portofolio:** ${c.projectIdea}\n`;
      }
      md += `\n`;
    });

    md += `---\n*Dibuat otomatis oleh Sistem Rekomendasi Mata Kuliah AI (Astro & Cloudflare Workers ready)*\n`;

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rencana-studi-${(careerTitle || 'mahasiswa').toLowerCase().replace(/\s+/g, '-')}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border-l-2 border-slate-200 w-full max-w-md h-full flex flex-col justify-between shadow-2xl p-6 sm:p-7 rounded-l-[2.5rem]">
        
        {/* Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b-2 border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold">
                <BookMarked className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-black text-slate-900">Rencana Studi Pilihan</h2>
                <p className="text-xs text-slate-500 font-medium truncate max-w-[200px]">Target: {careerTitle || 'Karier Impian'}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* SKS Summary Bento Banner */}
          <div className="mt-4 p-5 rounded-[1.5rem] bg-blue-50 border-2 border-blue-100 flex items-center justify-between shadow-xs">
            <div>
              <span className="text-xs text-blue-700 font-bold uppercase tracking-wider block">Akumulasi Beban Belajar</span>
              <div className="text-2xl font-black text-slate-900 mt-0.5">
                {totalSks} <span className="text-xs text-slate-500 font-normal">SKS Terpilih</span>
              </div>
            </div>
            <div className="text-right">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-blue-600 text-white shadow-sm">
                {savedCourses.length} Mata Kuliah
              </span>
            </div>
          </div>
        </div>

        {/* Courses List */}
        <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-1">
          {savedCourses.length === 0 ? (
            <div className="text-center py-16 px-4">
              <BookMarked className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-800">Belum ada mata kuliah yang disimpan</p>
              <p className="text-xs text-slate-500 mt-1">
                Klik ikon bookmark pada kartu mata kuliah untuk menambahkannya ke rencana studi kamu.
              </p>
            </div>
          ) : (
            savedCourses.map((c) => (
              <div
                key={c.code}
                className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-100 flex items-start justify-between gap-3 group hover:border-slate-300 transition-all"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="font-mono text-[11px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">{c.code}</span>
                    <span className="text-[11px] font-semibold text-slate-500">• {c.sks} SKS</span>
                    <span className="text-[11px] font-semibold text-slate-500">• {c.recommendedSemester}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-1">{c.name}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{c.category}</p>
                </div>
                <button
                  onClick={() => onRemoveCourse(c.code)}
                  className="text-slate-400 hover:text-rose-600 p-1.5 transition-colors cursor-pointer shrink-0"
                  title="Hapus dari rencana"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {savedCourses.length > 0 && (
          <div className="pt-4 border-t-2 border-slate-100 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleExportMarkdown}
                className="py-3 px-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md shadow-blue-200"
              >
                <Download className="w-3.5 h-3.5" />
                Export Markdown
              </button>
              <button
                onClick={handlePrint}
                className="py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 border-2 border-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Cetak Rencana
              </button>
            </div>

            <button
              onClick={onClearAll}
              className="w-full py-2 text-center text-xs text-rose-500 hover:text-rose-700 font-bold transition-colors cursor-pointer"
            >
              Hapus Semua Pilihan
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

