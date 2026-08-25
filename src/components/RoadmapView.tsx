import React from 'react';
import { Compass, CheckCircle2, Flag, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { RoadmapPhase } from '../types';

interface RoadmapViewProps {
  roadmap: RoadmapPhase[];
  careerTitle: string;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({ roadmap, careerTitle }) => {
  return (
    <div className="space-y-6">
      {/* Header Bento Box */}
      <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3.5 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-xs">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Roadmap Belajar Semester: {careerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Tahapan langkah terstruktur dari awal kuliah hingga siap terjun ke industri global.
            </p>
          </div>
        </div>
      </div>

      {/* Timeline Steps Bento List */}
      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-4 before:bottom-4 before:w-1 before:bg-blue-200">
        {roadmap.map((phase, index) => {
          return (
            <div
              key={index}
              className="relative bg-white border-2 border-slate-200 hover:border-blue-500 rounded-[2rem] p-6 sm:p-7 transition-all duration-200 shadow-sm group"
            >
              {/* Step indicator node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-8 h-8 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center text-xs font-black text-blue-600 shadow-xs group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                {index + 1}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {phase.phaseName}
                </h3>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                  <Calendar className="w-3.5 h-3.5" />
                  {phase.targetSemester}
                </span>
              </div>

              <p className="text-sm text-slate-600 mb-4 leading-relaxed font-normal">
                {phase.description}
              </p>

              {/* Milestone Box */}
              <div className="bg-slate-50 border-2 border-slate-200/80 rounded-2xl p-4 flex items-start gap-3">
                <Flag className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 block mb-0.5">
                    Target Capaian & Milestone:
                  </span>
                  <p className="text-xs text-slate-700 font-medium">
                    {phase.keyMilestone}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

