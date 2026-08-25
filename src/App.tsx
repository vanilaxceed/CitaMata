import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StudentForm } from './components/StudentForm';
import { AnalysisSummaryCard } from './components/AnalysisSummaryCard';
import { CourseCard } from './components/CourseCard';
import { RoadmapView } from './components/RoadmapView';
import { SkillsCertView } from './components/SkillsCertView';
import { AstroProjectViewer } from './components/AstroProjectViewer';
import { CourseModal } from './components/CourseModal';
import { StudyPlanDrawer } from './components/StudyPlanDrawer';
import { RecommendationResult, RecommendedCourse, StudentInput } from './types';
import { Sparkles, BookOpen, Compass, Layers, Code2, Search, Filter, AlertCircle, ArrowUpRight, GraduationCap } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'advisor' | 'roadmap' | 'skills' | 'astro-code' | 'study-plan'>('advisor');
  const [recommendationData, setRecommendationData] = useState<RecommendationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [savedCourses, setSavedCourses] = useState<RecommendedCourse[]>(() => {
    try {
      const saved = localStorage.getItem('karierku_saved_courses');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedCourseForModal, setSelectedCourseForModal] = useState<RecommendedCourse | null>(null);
  const [isCourseModalOpen, setIsCourseModalOpen] = useState<boolean>(false);
  const [isStudyPlanOpen, setIsStudyPlanOpen] = useState<boolean>(false);

  // Filter & Search states
  const [categoryFilter, setCategoryFilter] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Persist saved courses to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('karierku_saved_courses', JSON.stringify(savedCourses));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [savedCourses]);

  // Load default initial recommendation on first load
  useEffect(() => {
    fetchInitialRecommendation();
  }, []);

  const fetchInitialRecommendation = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/recommend-courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          careerGoal: 'Ingin menjadi AI / Machine Learning Engineer yang membangun arsitektur LLM modern dan mendeploy ke cloud edge',
          currentMajor: 'Teknik Informatika',
          currentSemester: 'Semester 3 - 4',
          preferredFocus: 'Seimbang (Teori Fundamental & Praktik Portofolio)',
          interestTags: ['Artificial Intelligence', 'Cloudflare Workers', 'Deep Learning'],
        }),
      });

      if (!res.ok) {
        throw new Error('Gagal memuat rekomendasi');
      }

      const data = await res.json();
      setRecommendationData(data);
    } catch (err: any) {
      console.error(err);
      setError('Terjadi kendala saat memuat rekomendasi. Anda tetap dapat menggunakan form input.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = async (input: StudentInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/recommend-courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Gagal memproses rekomendasi.');
      }

      const data = await res.json();
      setRecommendationData(data);
      setActiveTab('advisor');

      // Smooth scroll to results
      setTimeout(() => {
        const el = document.getElementById('results-section');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Terjadi kesalahan sistem saat menghubungi Gemini AI.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSaveCourse = (course: RecommendedCourse) => {
    setSavedCourses((prev) => {
      const exists = prev.some((c) => c.code === course.code);
      if (exists) {
        return prev.filter((c) => c.code !== course.code);
      } else {
        return [...prev, course];
      }
    });
  };

  const handleOpenDetailModal = (course: RecommendedCourse) => {
    setSelectedCourseForModal(course);
    setIsCourseModalOpen(true);
  };

  const handleExportMarkdownSummary = () => {
    if (!recommendationData) return;
    let md = `# 🎯 Ringkasan Rekomendasi Kurikulum & Mata Kuliah\n\n`;
    md += `**Jalur Karir:** ${recommendationData.careerTitle}\n`;
    md += `**Match Score:** ${recommendationData.careerMatchScore}%\n\n`;
    md += `## 💡 Analisis Kurikulum\n${recommendationData.analysisSummary}\n\n`;
    md += `## 📈 Tren Industri\n${recommendationData.industryTrends}\n\n`;
    md += `## 📚 Daftar Rekomendasi Mata Kuliah:\n\n`;

    recommendationData.courses.forEach((c, idx) => {
      md += `### ${idx + 1}. [${c.code}] ${c.name} (${c.sks} SKS)\n`;
      md += `- **Kategori:** ${c.category} | **Semester:** ${c.recommendedSemester}\n`;
      md += `- **Alasan Relevansi:** ${c.whyRelevant}\n`;
      if (c.projectIdea) md += `- **Ide Proyek:** ${c.projectIdea}\n`;
      md += `\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rekomendasi-${recommendationData.careerTitle.toLowerCase().replace(/\s+/g, '-')}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Filter courses
  const filteredCourses = (recommendationData?.courses || []).filter((c) => {
    const matchesCat =
      categoryFilter === 'Semua' ||
      (categoryFilter === 'Wajib' && c.category.toLowerCase().includes('wajib')) ||
      (categoryFilter === 'Pilihan' && c.category.toLowerCase().includes('pilihan')) ||
      (categoryFilter === 'Peminatan' && (c.category.toLowerCase().includes('peminatan') || c.category.toLowerCase().includes('interdisipliner')));

    const matchesSearch =
      searchQuery.trim() === '' ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.whyRelevant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.skillsGained && c.skillsGained.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())));

    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500 selection:text-white antialiased flex flex-col justify-between">
      
      {/* Top Navbar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCoursesCount={savedCourses.length}
        openStudyPlan={() => setIsStudyPlanOpen(true)}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex-1 w-full space-y-10">
        
        {/* Hero Section */}
        <section className="text-center space-y-4 max-w-3xl mx-auto pt-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>AI Academic & Career Curriculum Advisor</span>
            <span className="text-slate-300">•</span>
            <span className="text-blue-600 font-bold">Astro + Cloudflare Workers</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            Petakan Mata Kuliah Impian untuk{' '}
            <span className="text-blue-600">
              Karier Masa Depanmu
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Ceritakan aspirasi karirmu. Google Gemini AI akan menganalisis profilmu dan merumuskan kurikulum mata kuliah wajib, pilihan, silabus, dan roadmap semester yang paling relevan dengan standar industri.
          </p>
        </section>

        {/* Interactive Student Input Form */}
        <section>
          <StudentForm onSubmit={handleFormSubmit} isLoading={isLoading} />
        </section>

        {/* Error Alert */}
        {error && (
          <div className="p-5 rounded-[2rem] bg-rose-50 border-2 border-rose-200 text-rose-800 text-xs sm:text-sm flex items-center gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span className="font-semibold">{error}</span>
          </div>
        )}

        {/* Dynamic Results Sections */}
        {recommendationData && (
          <div id="results-section" className="space-y-8 pt-4">
            
            {/* Tab: Rekomendasi MK */}
            {activeTab === 'advisor' && (
              <div className="space-y-8">
                
                {/* Executive Summary Bento Card */}
                <AnalysisSummaryCard
                  data={recommendationData}
                  onExportMarkdown={handleExportMarkdownSummary}
                />

                {/* Filter and Course Cards List */}
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                        Daftar Rekomendasi Mata Kuliah ({recommendationData.courses.length} MK Tersedia)
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">
                        Disusun berdasarkan relevansi kompetensi terhadap peran {recommendationData.careerTitle}.
                      </p>
                    </div>

                    {/* Filter Pills & Search Bento Controls */}
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Cari mata kuliah / skill..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-8 pr-3 py-2 text-xs rounded-2xl bg-white border-2 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none w-44 sm:w-52 shadow-xs"
                        />
                      </div>

                      <div className="flex items-center gap-1 bg-white p-1 rounded-2xl border-2 border-slate-200 text-xs shadow-xs">
                        {['Semua', 'Wajib', 'Pilihan', 'Peminatan'].map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setCategoryFilter(cat)}
                            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                              categoryFilter === cat
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Course Cards Grid */}
                  {filteredCourses.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-[2rem] border-2 border-slate-200 shadow-sm">
                      <p className="text-sm font-bold text-slate-600">Tidak ada mata kuliah yang cocok dengan kata kunci filter.</p>
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setCategoryFilter('Semua');
                        }}
                        className="mt-2 text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                      >
                        Reset Filter
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredCourses.map((course) => (
                        <CourseCard
                          key={course.code}
                          course={course}
                          isSaved={savedCourses.some((c) => c.code === course.code)}
                          onToggleSave={toggleSaveCourse}
                          onViewDetail={handleOpenDetailModal}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tab: Roadmap Semester */}
            {activeTab === 'roadmap' && (
              <RoadmapView
                roadmap={recommendationData.roadmap}
                careerTitle={recommendationData.careerTitle}
              />
            )}

            {/* Tab: Kompetensi & Sertifikasi */}
            {activeTab === 'skills' && (
              <SkillsCertView
                skills={recommendationData.skillsBreakdown}
                certifications={recommendationData.certifications}
                tips={recommendationData.tipsForSuccess}
                careerTitle={recommendationData.careerTitle}
              />
            )}

            {/* Tab: Source Code Proyek Astro */}
            {activeTab === 'astro-code' && <AstroProjectViewer />}
          </div>
        )}
      </main>

      {/* Detailed Course Modal */}
      <CourseModal
        course={selectedCourseForModal}
        isOpen={isCourseModalOpen}
        onClose={() => setIsCourseModalOpen(false)}
        isSaved={Boolean(
          selectedCourseForModal && savedCourses.some((c) => c.code === selectedCourseForModal.code)
        )}
        onToggleSave={toggleSaveCourse}
      />

      {/* Saved Study Plan Drawer */}
      <StudyPlanDrawer
        isOpen={isStudyPlanOpen}
        onClose={() => setIsStudyPlanOpen(false)}
        savedCourses={savedCourses}
        onRemoveCourse={(code) => setSavedCourses((prev) => prev.filter((c) => c.code !== code))}
        onClearAll={() => setSavedCourses([])}
        careerTitle={recommendationData?.careerTitle || ''}
      />

      {/* Footer */}
      <footer className="border-t-2 border-slate-200 bg-white py-6 mt-16 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-medium">
            <span className="font-bold text-slate-900">KarierKu AI</span>
            <span>—</span>
            <span>Rekomendasi Mata Kuliah Berbasis Astrojs & Cloudflare Workers</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400 font-medium">
            <span>Powered by Google Gemini 3.7 Flash</span>
            <span>•</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

