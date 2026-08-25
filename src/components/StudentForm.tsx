import React, { useState } from 'react';
import { Sparkles, Compass, Lightbulb, CheckCircle2, RotateCcw, Flame, Users, Zap, Check } from 'lucide-react';
import { SAMPLE_CAREER_PROMPTS, MAJORS_LIST, SEMESTER_LIST, FOCUS_LIST, QuickPrompt } from '../data/sampleInterests';
import { StudentInput } from '../types';

interface StudentFormProps {
  onSubmit: (input: StudentInput) => void;
  isLoading: boolean;
}

export const StudentForm: React.FC<StudentFormProps> = ({ onSubmit, isLoading }) => {
  const [careerGoal, setCareerGoal] = useState<string>('');
  const [currentMajor, setCurrentMajor] = useState<string>(MAJORS_LIST[0]);
  const [currentSemester, setCurrentSemester] = useState<string>(SEMESTER_LIST[1]);
  const [preferredFocus, setPreferredFocus] = useState<string>(FOCUS_LIST[0]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);

  const handleApplyPreset = (preset: QuickPrompt) => {
    setCareerGoal(preset.text);
    const matchedMajor = MAJORS_LIST.find((m) => preset.major.includes(m)) || preset.major;
    setCurrentMajor(matchedMajor);
    setSelectedTags(preset.tags);
    setActivePresetId(preset.id);
  };

  const handleReset = () => {
    setCareerGoal('');
    setSelectedTags([]);
    setActivePresetId(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!careerGoal.trim()) return;
    onSubmit({
      careerGoal: careerGoal.trim(),
      currentMajor,
      currentSemester,
      preferredFocus,
      interestTags: selectedTags,
    });
  };

  const availableTags = [
    'Artificial Intelligence',
    'Cloudflare Workers',
    'Fullstack Web',
    'Cybersecurity',
    'UI/UX Design',
    'Fintech',
    'Big Data & Analytics',
    'Mobile App',
    'DevOps',
    'Game Dev',
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Primary Bento Card (8 Cols): Input Form */}
      <section className="lg:col-span-8 bg-white rounded-[2rem] border-2 border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
        
        {/* Step Indicator Header */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                1
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Apa cita-cita atau karir impianmu?
              </h2>
            </div>
            {careerGoal && (
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-slate-400 hover:text-slate-700 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>

          {/* Preset Inspirations */}
          <div className="mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
              Inspirasi Cita-Cita Populer:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SAMPLE_CAREER_PROMPTS.map((preset) => {
                const isSelected = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    id={`preset-${preset.id}`}
                    onClick={() => handleApplyPreset(preset)}
                    className={`p-2.5 rounded-xl text-left text-xs transition-all border-2 flex flex-col justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 border-blue-500 text-blue-900 shadow-xs'
                        : 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <span className="font-bold line-clamp-1">{preset.title}</span>
                    <span className="text-[10px] text-slate-500 mt-0.5 block">{preset.category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Form Controls */}
        <form onSubmit={handleFormSubmit} className="space-y-4 mt-2">
          <div>
            <div className="relative">
              <textarea
                id="careerGoal"
                name="careerGoal"
                rows={4}
                required
                value={careerGoal}
                onChange={(e) => {
                  setCareerGoal(e.target.value);
                  if (activePresetId) setActivePresetId(null);
                }}
                placeholder="Contoh: Saya ingin menjadi AI / Machine Learning Engineer yang ahli dalam merancang arsitektur LLM modern, pipelines data streaming, dan deploy model ke edge cloud infrastructure..."
                className="w-full rounded-2xl bg-slate-50 border-2 border-slate-100 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 text-slate-800 placeholder:text-slate-400 p-5 text-sm sm:text-base leading-relaxed transition-all resize-none font-medium"
              ></textarea>
              <div className="absolute right-4 bottom-4 text-xs font-semibold text-slate-400">
                {careerGoal.length} karakter
              </div>
            </div>
          </div>

          {/* Quick Tag Pills */}
          <div>
            <span className="block text-xs font-bold text-slate-500 mb-2">
              Topik & Minat Tambahan:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {availableTags.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Academic Profile Selection Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t-2 border-slate-100">
            <div>
              <label htmlFor="currentMajor" className="block text-xs font-bold text-slate-700 mb-1">
                Program Studi / Jurusan
              </label>
              <select
                id="currentMajor"
                name="currentMajor"
                value={currentMajor}
                onChange={(e) => setCurrentMajor(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-800 p-2.5 text-xs font-semibold focus:border-blue-500 focus:bg-white transition-all cursor-pointer"
              >
                {MAJORS_LIST.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="currentSemester" className="block text-xs font-bold text-slate-700 mb-1">
                Posisi Semester
              </label>
              <select
                id="currentSemester"
                name="currentSemester"
                value={currentSemester}
                onChange={(e) => setCurrentSemester(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-800 p-2.5 text-xs font-semibold focus:border-blue-500 focus:bg-white transition-all cursor-pointer"
              >
                {SEMESTER_LIST.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="preferredFocus" className="block text-xs font-bold text-slate-700 mb-1">
                Orientasi Belajar
              </label>
              <select
                id="preferredFocus"
                name="preferredFocus"
                value={preferredFocus}
                onChange={(e) => setPreferredFocus(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border-2 border-slate-200 text-slate-800 p-2.5 text-xs font-semibold focus:border-blue-500 focus:bg-white transition-all cursor-pointer"
              >
                {FOCUS_LIST.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            id="submit-recommendation-btn"
            disabled={isLoading || !careerGoal.trim()}
            className={`w-full py-4 px-6 rounded-2xl font-bold text-base text-white transition-all flex items-center justify-center gap-3 cursor-pointer shadow-md ${
              isLoading || !careerGoal.trim()
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.99] shadow-blue-200'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Sedang Menganalisis Kurikulum dengan Gemini Pro...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Analisis Rekomendasi AI</span>
              </>
            )}
          </button>
        </form>
      </section>

      {/* Aside Bento Cards (4 Cols) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* Top Aside: Indigo Bento Card */}
        <aside className="bg-indigo-600 rounded-[2rem] p-7 text-white flex flex-col justify-between shadow-md shadow-indigo-100 flex-1 min-h-[220px]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-5 h-5 text-indigo-200" />
              <h3 className="text-lg font-bold text-white">Tips Pengisian</h3>
            </div>
            <p className="text-sm mt-2 leading-relaxed text-indigo-100 font-normal">
              Sebutkan teknologi spesifik, industri yang kamu minati (Fintech, Healthtech, Game), atau peran kerja yang ingin kamu capai untuk hasil kurikulum yang paling akurat.
            </p>
          </div>

          <div className="flex items-center justify-between pt-6 mt-4 border-t border-indigo-500/50">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-indigo-200 text-indigo-800 text-[10px] font-bold flex items-center justify-center">
                AI
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-teal-200 text-teal-800 text-[10px] font-bold flex items-center justify-center">
                CF
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-amber-200 text-amber-800 text-[10px] font-bold flex items-center justify-center">
                AS
              </div>
            </div>
            <div className="text-xs font-bold text-indigo-100">
              +2k Mahasiswa Terbantu
            </div>
          </div>
        </aside>

        {/* Bottom Aside: System Status Bento Card */}
        <aside className="bg-white rounded-[2rem] border-2 border-slate-200 p-6 flex flex-col justify-center gap-2 shadow-sm">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">
            Status Arsitektur Sistem
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 bg-emerald-500 rounded-full animate-pulse shadow-sm shadow-emerald-200"></div>
            <span className="font-black text-xl text-slate-900">Edge Optimized</span>
          </div>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Deployment SSR aktif di 200+ lokasi via Cloudflare Workers & Astro.js dengan latensi minimal.
          </p>
        </aside>
      </div>
    </div>
  );
};

