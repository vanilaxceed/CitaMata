import React from 'react';
import { BookOpen, Bookmark, BookmarkCheck, Sparkles, ChevronRight, Zap, Code, GraduationCap } from 'lucide-react';
import { RecommendedCourse } from '../types';

interface CourseCardProps {
  course: RecommendedCourse;
  isSaved: boolean;
  onToggleSave: (course: RecommendedCourse) => void;
  onViewDetail: (course: RecommendedCourse) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  isSaved,
  onToggleSave,
  onViewDetail,
}) => {
  const getCategoryColor = (cat: string) => {
    const c = (cat || '').toLowerCase();
    if (c.includes('wajib')) return 'bg-blue-50 text-blue-700 border-blue-200';
    if (c.includes('pilihan')) return 'bg-teal-50 text-teal-700 border-teal-200';
    if (c.includes('peminatan')) return 'bg-purple-50 text-purple-700 border-purple-200';
    return 'bg-amber-50 text-amber-700 border-amber-200';
  };

  const getDifficultyColor = (diff: string) => {
    const d = (diff || '').toLowerCase();
    if (d.includes('fundamental') || d.includes('pemula')) return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (d.includes('menengah')) return 'text-amber-700 bg-amber-50 border-amber-200';
    return 'text-rose-700 bg-rose-50 border-rose-200';
  };

  return (
    <div className="bg-white border-2 border-slate-200 hover:border-blue-500 rounded-[2rem] p-6 sm:p-7 transition-all duration-200 hover:shadow-md flex flex-col justify-between group shadow-xs">
      
      {/* Top Meta Bar */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-black tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200 shadow-xs">
              {course.code}
            </span>
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getCategoryColor(course.category)}`}>
              {course.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
              {course.sks} SKS
            </span>
            <button
              onClick={() => onToggleSave(course)}
              id={`save-course-${course.code}`}
              className={`p-2 rounded-xl border-2 transition-all cursor-pointer ${
                isSaved
                  ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                  : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700 hover:border-slate-300'
              }`}
              title={isSaved ? 'Hapus dari Rencana Studi' : 'Simpan ke Rencana Studi'}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
          {course.name}
        </h3>
        {course.nameEn && (
          <p className="text-xs text-slate-400 italic mb-3 font-medium">
            {course.nameEn}
          </p>
        )}

        {/* Why Relevant */}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3 font-normal">
          {course.whyRelevant}
        </p>

        {/* Key skills pills */}
        {course.skillsGained && course.skillsGained.length > 0 && (
          <div className="mb-4">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">
              Kompetensi yang Dibangun:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {course.skillsGained.slice(0, 3).map((skill, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 text-xs font-medium rounded-xl bg-slate-50 text-slate-700 border border-slate-200"
                >
                  {skill}
                </span>
              ))}
              {course.skillsGained.length > 3 && (
                <span className="px-2 py-1 text-[11px] text-slate-400 font-semibold">
                  +{course.skillsGained.length - 3} lainnya
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer Info & Action */}
      <div className="pt-4 border-t-2 border-slate-100 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-500 font-semibold">
            {course.recommendedSemester}
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getDifficultyColor(course.difficultyLevel)}`}>
            {course.difficultyLevel}
          </span>
        </div>

        <button
          onClick={() => onViewDetail(course)}
          id={`view-detail-${course.code}`}
          className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>Detail & Silabus</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

