import React from 'react';
import { X, BookOpen, Bookmark, BookmarkCheck, CheckCircle2, Lightbulb, Code2, GraduationCap, Clock } from 'lucide-react';
import { RecommendedCourse } from '../types';

interface CourseModalProps {
  course: RecommendedCourse | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (course: RecommendedCourse) => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({
  course,
  isOpen,
  onClose,
  isSaved,
  onToggleSave,
}) => {
  if (!isOpen || !course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Modal Bento Card */}
      <div className="bg-white border-2 border-slate-200 rounded-[2.5rem] max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden max-h-[90vh] flex flex-col justify-between">
        
        {/* Top Header */}
        <div>
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-xs font-black text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200 shadow-xs">
                  {course.code}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  {course.category}
                </span>
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-lg border border-slate-200">
                  {course.sks} SKS
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                {course.name}
              </h2>
              {course.nameEn && (
                <p className="text-xs text-slate-400 italic mt-0.5 font-medium">
                  {course.nameEn}
                </p>
              )}
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Meta Stats Bento */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 py-3 border-y-2 border-slate-100 mb-5 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">Rekomendasi Semester</span>
              <span className="font-bold text-slate-800">{course.recommendedSemester}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Tingkat Kesulitan</span>
              <span className="font-bold text-slate-800">{course.difficultyLevel}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Skor Relevansi</span>
              <span className="font-black text-blue-600">{course.relevanceRating}% Sesuai</span>
            </div>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto space-y-5 pr-1 text-xs sm:text-sm">
          
          {/* Why Relevant Section */}
          <div>
            <h3 className="font-black text-slate-900 mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-blue-600" />
              Mengapa Mata Kuliah Ini Krusial?
            </h3>
            <p className="text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border-2 border-slate-100 font-normal">
              {course.whyRelevant}
            </p>
          </div>

          {/* Key Topics / Syllabus */}
          {course.keyTopics && course.keyTopics.length > 0 && (
            <div>
              <h3 className="font-black text-slate-900 mb-2 flex items-center gap-1.5 text-xs uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                Pokok Bahasan / Silabus Utama:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {course.keyTopics.map((topic, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-50 border-2 border-slate-100 text-xs text-slate-800 font-semibold flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></span>
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Project / Portfolio Idea */}
          {course.projectIdea && (
            <div className="bg-blue-50/60 border-2 border-blue-100 rounded-2xl p-4">
              <h3 className="font-bold text-blue-900 mb-1 flex items-center gap-1.5 text-xs uppercase tracking-wider">
                <Lightbulb className="w-4 h-4 text-blue-600" />
                Ide Tugas Akhir / Proyek Portofolio Terkait:
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {course.projectIdea}
              </p>
            </div>
          )}

          {/* Skills Gained */}
          {course.skillsGained && course.skillsGained.length > 0 && (
            <div>
              <h3 className="font-black text-slate-900 mb-2 text-xs uppercase tracking-wider">
                Skill & Tools yang Dikuasai:
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {course.skillsGained.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-bold rounded-xl bg-slate-100 text-slate-800 border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-5 mt-4 border-t-2 border-slate-100 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Tutup
          </button>

          <button
            onClick={() => onToggleSave(course)}
            id={`modal-save-btn-${course.code}`}
            className={`px-5 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm ${
              isSaved
                ? 'bg-blue-600 text-white shadow-blue-200'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="w-4 h-4" />
                <span>Tersimpan di Rencana Studi</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span>Simpan ke Rencana Studi</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

