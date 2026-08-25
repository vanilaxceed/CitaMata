import React, { useState } from 'react';
import { Code2, Copy, Check, Terminal, ExternalLink, Cloud, Cpu, Sparkles, FolderTree, FileCode } from 'lucide-react';
import { ASTRO_PROJECT_FILES } from '../data/astroProjectCode';
import { ProjectFile } from '../types';

export const AstroProjectViewer: React.FC = () => {
  const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
  const [copiedFile, setCopiedFile] = useState<boolean>(false);
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const currentFile: ProjectFile = ASTRO_PROJECT_FILES[selectedFileIndex];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentFile.content);
    setCopiedFile(true);
    setTimeout(() => setCopiedFile(false), 2000);
  };

  const handleCopyCommand = (cmd: string, id: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCommand(id);
    setTimeout(() => setCopiedCommand(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Overview Bento Card */}
      <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1 text-xs font-bold rounded-full bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1.5">
                <Cloud className="w-3.5 h-3.5" />
                Arsitektur Astro.js + Cloudflare Workers
              </span>
              <span className="px-3.5 py-1 text-xs font-bold rounded-full bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Gemini AI API
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Struktur Proyek & Source Code Standar
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed font-normal">
              Berikut adalah berkas kode sumber lengkap proyek <strong>Astro.js SSR</strong> dengan adapter <strong>Cloudflare Workers</strong>, Tailwind CSS, dan endpoint API serverless untuk integrasi Gemini AI yang siap kamu deploy langsung ke Cloudflare Edge Network.
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-200 text-xs text-slate-700 space-y-2 shrink-0">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-blue-600" />
              Quick Deploy via Wrangler:
            </div>
            <code className="block bg-slate-900 text-teal-300 p-2.5 rounded-xl font-mono text-[11px]">
              npx wrangler deploy
            </code>
          </div>
        </div>
      </div>

      {/* Code Explorer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: File Tree List */}
        <div className="lg:col-span-4 bg-white border-2 border-slate-200 rounded-[2rem] p-5 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-400 mb-3 px-2">
              <FolderTree className="w-4 h-4 text-blue-600" />
              Daftar Berkas Proyek Astro
            </div>

            <div className="space-y-1.5">
              {ASTRO_PROJECT_FILES.map((file, idx) => {
                const isSelected = selectedFileIndex === idx;
                return (
                  <button
                    key={file.path}
                    onClick={() => setSelectedFileIndex(idx)}
                    id={`file-tab-${idx}`}
                    className={`w-full text-left p-3 rounded-2xl text-xs transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-200'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-2 border-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileCode className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-blue-600'}`} />
                      <span className="truncate font-mono">{file.name}</span>
                    </div>
                    <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}`}>
                      {file.language}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Guide */}
          <div className="mt-6 pt-4 border-t-2 border-slate-100 text-xs text-slate-500 space-y-2">
            <p className="font-bold text-slate-900">💡 Cara Menjalankan di Lokal:</p>
            <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-600 font-medium">
              <li>Ekstrak atau buat folder baru</li>
              <li>Jalankan <code className="text-blue-600 bg-slate-100 px-1 py-0.5 rounded">npm install</code></li>
              <li>Set secret <code className="text-blue-600 bg-slate-100 px-1 py-0.5 rounded">GEMINI_API_KEY</code></li>
              <li>Mulai dev server: <code className="text-blue-600 bg-slate-100 px-1 py-0.5 rounded">npm run dev</code></li>
            </ol>
          </div>
        </div>

        {/* Right: Code Viewer Container */}
        <div className="lg:col-span-8 bg-slate-900 border-2 border-slate-800 rounded-[2rem] overflow-hidden flex flex-col shadow-md">
          
          {/* File Header Bar */}
          <div className="bg-slate-800/90 px-5 py-3.5 border-b border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-teal-300">
                {currentFile.path}
              </span>
              <span className="text-[11px] text-slate-400 hidden sm:inline">
                — {currentFile.description}
              </span>
            </div>

            <button
              onClick={handleCopyCode}
              id="copy-code-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-xs font-bold text-slate-100 transition-all cursor-pointer"
            >
              {copiedFile ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Salin Kode</span>
                </>
              )}
            </button>
          </div>

          {/* Code Content */}
          <div className="p-5 overflow-x-auto max-h-[520px] bg-slate-950 font-mono text-xs text-slate-200 leading-relaxed selection:bg-blue-500 selection:text-white">
            <pre className="whitespace-pre">
              <code>{currentFile.content}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Deployment Walkthrough Steps Bento */}
      <div className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm">
        <h3 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-blue-600" />
          Langkah Setup & Deployment ke Cloudflare Workers
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="bg-slate-50 border-2 border-slate-100 p-5 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-600">Langkah 1</span>
              <button
                onClick={() => handleCopyCommand('npm create astro@latest my-course-app -- --template minimal\ncd my-course-app\nnpx astro add cloudflare tailwind', 'step1')}
                className="text-[11px] font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                {copiedCommand === 'step1' ? '✓ Tersalin' : 'Salin'}
              </button>
            </div>
            <p className="text-xs text-slate-900 font-bold">Inisialisasi Proyek Astro:</p>
            <pre className="bg-slate-900 p-3 rounded-xl text-[11px] text-teal-300 font-mono overflow-x-auto">
npm create astro@latest my-course-app
cd my-course-app
npx astro add cloudflare tailwind
            </pre>
          </div>

          <div className="bg-slate-50 border-2 border-slate-100 p-5 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-600">Langkah 2</span>
              <button
                onClick={() => handleCopyCommand('npm install @google/genai\nnpx wrangler secret put GEMINI_API_KEY', 'step2')}
                className="text-[11px] font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                {copiedCommand === 'step2' ? '✓ Tersalin' : 'Salin'}
              </button>
            </div>
            <p className="text-xs text-slate-900 font-bold">Install SDK & Set API Key:</p>
            <pre className="bg-slate-900 p-3 rounded-xl text-[11px] text-teal-300 font-mono overflow-x-auto">
npm install @google/genai
npx wrangler secret put GEMINI_API_KEY
            </pre>
          </div>

          <div className="bg-slate-50 border-2 border-slate-100 p-5 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-600">Langkah 3</span>
              <button
                onClick={() => handleCopyCommand('npm run build\nnpx wrangler deploy', 'step3')}
                className="text-[11px] font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                {copiedCommand === 'step3' ? '✓ Tersalin' : 'Salin'}
              </button>
            </div>
            <p className="text-xs text-slate-900 font-bold">Build & Deploy ke Global Edge:</p>
            <pre className="bg-slate-900 p-3 rounded-xl text-[11px] text-teal-300 font-mono overflow-x-auto">
npm run build
npx wrangler deploy
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

