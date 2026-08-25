import React from 'react';
import { Layers, Wrench, Award, CheckCircle2, Lightbulb, Sparkles, Cpu, ShieldCheck } from 'lucide-react';
import { SkillsBreakdown } from '../types';

interface SkillsCertViewProps {
  skills: SkillsBreakdown;
  certifications: string[];
  tips: string[];
  careerTitle: string;
}

export const SkillsCertView: React.FC<SkillsCertViewProps> = ({
  skills,
  certifications,
  tips,
  careerTitle,
}) => {
  return (
    <div className="space-y-6">
      {/* Header Bento Box */}
      <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3.5 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-xs">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Pemetaan Kompetensi & Sertifikasi Industri
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Keahlian praktis yang dicari oleh recruiter dan standar sertifikasi global untuk {careerTitle}.
            </p>
          </div>
        </div>
      </div>

      {/* 3 Columns Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Technical Skills Bento Card */}
        <div className="bg-white border-2 border-slate-200 hover:border-blue-500 rounded-[2rem] p-6 transition-all shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-black text-blue-700 mb-4 pb-3 border-b-2 border-slate-100">
              <Cpu className="w-4 h-4 text-blue-600" />
              Technical & Hard Skills
            </div>
            <div className="space-y-2.5">
              {skills.technicalSkills.map((tech, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-slate-50 border-2 border-slate-100 text-xs text-slate-800 flex items-center gap-2.5 font-bold"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Soft Skills Bento Card */}
        <div className="bg-white border-2 border-slate-200 hover:border-teal-500 rounded-[2rem] p-6 transition-all shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-black text-teal-700 mb-4 pb-3 border-b-2 border-slate-100">
              <Sparkles className="w-4 h-4 text-teal-600" />
              Soft Skills & Mindset
            </div>
            <div className="space-y-2.5">
              {skills.softSkills.map((soft, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-slate-50 border-2 border-slate-100 text-xs text-slate-800 flex items-center gap-2.5 font-bold"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{soft}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tools & Frameworks Bento Card */}
        <div className="bg-white border-2 border-slate-200 hover:border-indigo-500 rounded-[2rem] p-6 transition-all shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-black text-indigo-700 mb-4 pb-3 border-b-2 border-slate-100">
              <Wrench className="w-4 h-4 text-indigo-600" />
              Tools, Runtime & Framework
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.toolsAndFrameworks.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-50 border-2 border-slate-100 text-xs font-bold text-slate-800 shadow-2xs hover:border-indigo-400 transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Certifications & Tips Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Certifications Bento */}
        <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 sm:p-7 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-black text-slate-900 mb-4">
            <Award className="w-5 h-5 text-amber-500" />
            Sertifikasi Industri yang Direkomendasikan
          </div>
          <div className="space-y-3">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-100 text-xs text-slate-800 flex items-start gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-black text-[11px] shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <span className="font-bold">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tips for Success Bento */}
        <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 sm:p-7 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-black text-slate-900 mb-4">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            Tips Sukses & Strategi Portofolio
          </div>
          <div className="space-y-3">
            {tips.map((tip, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-100 text-xs text-slate-700 flex items-start gap-3"
              >
                <span className="text-blue-600 font-bold shrink-0 mt-0.5">•</span>
                <span className="leading-relaxed font-normal">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

