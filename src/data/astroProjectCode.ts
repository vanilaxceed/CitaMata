import { ProjectFile } from '../types';

export const ASTRO_PROJECT_FILES: ProjectFile[] = [
  {
    name: "astro.config.mjs",
    path: "astro.config.mjs",
    language: "javascript",
    description: "Konfigurasi Astro dengan adapter Cloudflare Workers (mode SSR/server) dan Tailwind CSS.",
    content: `import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  output: 'server', // Server-Side Rendering untuk Cloudflare Workers API
  adapter: cloudflare({
    imageService: 'cloudflare',
    mode: 'advanced', // atau 'directory'
  }),
  integrations: [
    tailwind({
      applyBaseStyles: true,
    }),
  ],
});
`,
  },
  {
    name: "package.json",
    path: "package.json",
    language: "json",
    description: "Dependensi lengkap proyek Astro + Cloudflare Workers + Google GenAI.",
    content: `{
  "name": "astro-cloudflare-gemini-course-advisor",
  "type": "module",
  "version": "1.0.0",
  "scripts": {
    "dev": "astro dev",
    "start": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro",
    "deploy": "wrangler deploy"
  },
  "dependencies": {
    "@astrojs/cloudflare": "^11.1.0",
    "@astrojs/tailwind": "^5.1.0",
    "@google/genai": "^2.4.0",
    "astro": "^4.16.0",
    "clsx": "^2.1.1",
    "lucide-react": "^0.460.0",
    "tailwind-merge": "^2.5.4",
    "tailwindcss": "^3.4.14"
  },
  "devDependencies": {
    "@cloudflare/workers-types": "^4.20241022.0",
    "wrangler": "^3.84.0"
  }
}
`,
  },
  {
    name: "src/pages/api/recommend.ts",
    path: "src/pages/api/recommend.ts",
    language: "typescript",
    description: "Endpoint API Astro (Cloudflare Worker runtime) yang memanggil Google Gemini untuk rekomendasi mata kuliah.",
    content: `import type { APIRoute } from 'astro';
import { GoogleGenAI, Type } from '@google/genai';

export const prerender = false; // Memastikan endpoint ini dieksekusi on-demand (SSR) di Cloudflare Workers

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = await request.json();
    const { careerGoal, currentMajor, currentSemester } = body;

    if (!careerGoal || typeof careerGoal !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Harap masukkan cita-cita atau minat karir Anda.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Mengambil GEMINI_API_KEY dari Cloudflare Workers environment variables binding
    // locals.runtime.env tersedia di adapter @astrojs/cloudflare
    const env = (locals as any)?.runtime?.env || process.env;
    const apiKey = env.GEMINI_API_KEY;

    if (!apiKey) {
      return new Response(
        JSON.stringify({
          error: 'GEMINI_API_KEY belum dikonfigurasi di Cloudflare Workers Secrets.',
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const prompt = \`
Sebagai Konsultan Akademik dan Kurikulum Kampus:
Analisis profil mahasiswa berikut:
- Cita-cita / Minat Karir: "\${careerGoal}"
- Jurusan: "\${currentMajor || 'Umum'}"
- Semester: "\${currentSemester || 'Semester 1-2'}"

Berikan rekomendasi mata kuliah terstruktur, prospek karir, dan roadmap belajar dalam Bahasa Indonesia yang segar dan berjiwa muda.
\`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: 'Anda adalah AI Academic Advisor kampus modern. Hasilkan JSON rekomendasi mata kuliah valid.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            careerTitle: { type: Type.STRING },
            careerMatchScore: { type: Type.INTEGER },
            analysisSummary: { type: Type.STRING },
            industryTrends: { type: Type.STRING },
            courses: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  code: { type: Type.STRING },
                  name: { type: Type.STRING },
                  nameEn: { type: Type.STRING },
                  sks: { type: Type.INTEGER },
                  category: { type: Type.STRING },
                  recommendedSemester: { type: Type.STRING },
                  difficultyLevel: { type: Type.STRING },
                  relevanceRating: { type: Type.INTEGER },
                  whyRelevant: { type: Type.STRING },
                  keyTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
                  skillsGained: { type: Type.ARRAY, items: { type: Type.STRING } },
                  projectIdea: { type: Type.STRING },
                },
                required: ['code', 'name', 'sks', 'category', 'recommendedSemester', 'whyRelevant'],
              },
            },
            roadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phaseName: { type: Type.STRING },
                  targetSemester: { type: Type.STRING },
                  description: { type: Type.STRING },
                  keyMilestone: { type: Type.STRING },
                },
                required: ['phaseName', 'targetSemester', 'description', 'keyMilestone'],
              },
            },
            skillsBreakdown: {
              type: Type.OBJECT,
              properties: {
                technicalSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                softSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                toolsAndFrameworks: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
            },
            certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
            tipsForSuccess: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['careerTitle', 'careerMatchScore', 'analysisSummary', 'courses'],
        },
      },
    });

    const result = JSON.parse(response.text || '{}');

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=60',
      },
    });
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || 'Gagal memproses rekomendasi' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
`,
  },
  {
    name: "src/pages/index.astro",
    path: "src/pages/index.astro",
    language: "astro",
    description: "Halaman utama Astro dengan form interaktif mahasiswa dan tampilan hasil rekomendasi modern.",
    content: `---
// src/pages/index.astro
// Halaman utama berjiwa muda dengan Tailwind CSS & integrasi Cloudflare Workers
---

<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>KarierKu AI - Rekomendasi Mata Kuliah Cerdas</title>
    <meta name="description" content="Temukan mata kuliah ideal penunjang cita-cita karirmu dengan AI Gemini" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
  </head>
  <body class="bg-slate-900 text-slate-100 font-['Plus_Jakarta_Sans',sans-serif] min-h-screen antialiased selection:bg-indigo-500 selection:text-white">
    
    <!-- Glow Backdrop Effects -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      <div class="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"></div>
      <div class="absolute top-1/3 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-40 left-1/3 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl"></div>
    </div>

    <!-- Header Navigation -->
    <header class="border-b border-slate-800/80 backdrop-blur-md sticky top-0 z-40 bg-slate-900/80">
      <div class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-teal-400 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <span class="text-xl font-black text-white">🎓</span>
          </div>
          <div>
            <h1 class="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">KarierKu AI</h1>
            <p class="text-xs text-slate-400 font-medium">Astro + Cloudflare Workers</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            ⚡ Powered by Gemini 3.7
          </span>
        </div>
      </div>
    </header>

    <main class="max-w-5xl mx-auto px-4 py-10">
      <!-- Hero Section -->
      <section class="text-center mb-10">
        <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-semibold mb-4">
          🚀 Panduan Akademik Masa Depan Mahasiswa
        </span>
        <h2 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
          Rencanakan Kuliah Sesuai <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-teal-300 bg-clip-text text-transparent">Cita-Cita Karirmu</span>
        </h2>
        <p class="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
          Ceritakan impian pekerjaan atau bidang yang ingin kamu kuasai. AI akan memetakan mata kuliah wajib, pilihan, dan roadmap kompetensi industri.
        </p>
      </section>

      <!-- Form Card -->
      <section class="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl mb-12">
        <form id="recommendForm" class="space-y-6">
          <div>
            <label for="careerGoal" class="block text-sm font-semibold text-slate-200 mb-2">
              Apa cita-cita, minat, atau peran impian yang ingin kamu tuju?
            </label>
            <textarea
              id="careerGoal"
              name="careerGoal"
              rows="4"
              required
              placeholder="Contoh: Saya ingin menjadi AI Engineer yang bisa membuat model LLM dan mendeploy aplikasi cerdas di cloud..."
              class="w-full rounded-xl bg-slate-900/90 border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-slate-100 placeholder-slate-500 p-4 text-sm resize-none transition-all"
            ></textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="currentMajor" class="block text-xs font-semibold text-slate-300 mb-1.5">
                Program Studi / Jurusan
              </label>
              <input
                type="text"
                id="currentMajor"
                name="currentMajor"
                placeholder="Contoh: Teknik Informatika"
                class="w-full rounded-lg bg-slate-900/90 border border-slate-700 focus:border-indigo-500 text-slate-100 p-3 text-sm"
              />
            </div>
            <div>
              <label for="currentSemester" class="block text-xs font-semibold text-slate-300 mb-1.5">
                Posisi Semester Saat Ini
              </label>
              <select
                id="currentSemester"
                name="currentSemester"
                class="w-full rounded-lg bg-slate-900/90 border border-slate-700 focus:border-indigo-500 text-slate-100 p-3 text-sm"
              >
                <option value="Semester 1 - 2">Semester 1 - 2 (Tingkat Awal)</option>
                <option value="Semester 3 - 4" selected>Semester 3 - 4 (Tingkat Menengah)</option>
                <option value="Semester 5 - 6">Semester 5 - 6 (Penjurusan & Magang)</option>
                <option value="Semester 7 - 8">Semester 7 - 8 (Tugas Akhir / Lulus)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            id="submitBtn"
            class="w-full py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-size-200 hover:bg-right hover:shadow-lg hover:shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span id="btnText">✨ Analisis & Dapatkan Rekomendasi Mata Kuliah</span>
            <span id="btnLoader" class="hidden animate-spin text-xl">⏳</span>
          </button>
        </form>
      </section>

      <!-- Results Container (Dynamic) -->
      <section id="resultsContainer" class="hidden space-y-8">
        <!-- Rendered via JavaScript from API response -->
      </section>
    </main>

    <script>
      const form = document.getElementById('recommendForm');
      const submitBtn = document.getElementById('submitBtn');
      const btnText = document.getElementById('btnText');
      const btnLoader = document.getElementById('btnLoader');
      const resultsContainer = document.getElementById('resultsContainer');

      form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form as HTMLFormElement);
        const payload = {
          careerGoal: formData.get('careerGoal'),
          currentMajor: formData.get('currentMajor') || 'Umum',
          currentSemester: formData.get('currentSemester'),
        };

        btnText!.textContent = 'Sedang Menganalisis dengan Gemini AI...';
        btnLoader?.classList.remove('hidden');
        (submitBtn as HTMLButtonElement).disabled = true;

        try {
          const res = await fetch('/api/recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });

          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Terjadi kesalahan');

          renderResults(data);
          resultsContainer?.classList.remove('hidden');
          resultsContainer?.scrollIntoView({ behavior: 'smooth' });
        } catch (err: any) {
          alert('Error: ' + err.message);
        } finally {
          btnText!.textContent = '✨ Analisis & Dapatkan Rekomendasi Mata Kuliah';
          btnLoader?.classList.add('hidden');
          (submitBtn as HTMLButtonElement).disabled = false;
        }
      });

      function renderResults(data: any) {
        if (!resultsContainer) return;
        resultsContainer.innerHTML = \`
          <div class="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/60 to-purple-950/60 border border-indigo-500/30">
            <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300">Jalur Karir Sasaran</span>
                <h3 class="text-2xl font-bold text-white mt-1">\${data.careerTitle}</h3>
              </div>
              <div class="text-right">
                <span class="text-xs text-slate-400">Match Score</span>
                <p class="text-2xl font-black text-emerald-400">\${data.careerMatchScore}%</p>
              </div>
            </div>
            <p class="text-slate-300 text-sm leading-relaxed mb-3">\${data.analysisSummary}</p>
            <p class="text-xs text-indigo-300 bg-indigo-900/30 p-3 rounded-lg border border-indigo-800/40">
              💡 <strong>Tren Industri:</strong> \${data.industryTrends}
            </p>
          </div>

          <div class="space-y-4">
            <h4 class="text-xl font-bold text-white flex items-center gap-2">
              📚 Daftar Rekomendasi Mata Kuliah (\${data.courses?.length || 0} MK)
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              \${data.courses.map((c: any) => \`
                <div class="p-5 rounded-xl bg-slate-800/70 border border-slate-700/70 hover:border-indigo-500/50 transition-all flex flex-col justify-between">
                  <div>
                    <div class="flex items-center justify-between mb-2">
                      <span class="text-xs font-mono font-bold text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800/40">\${c.code}</span>
                      <span class="text-xs font-semibold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded">\${c.sks} SKS</span>
                    </div>
                    <h5 class="text-base font-bold text-white">\${c.name}</h5>
                    <p class="text-xs text-slate-400 italic mb-2">\${c.nameEn || ''}</p>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">\${c.whyRelevant}</p>
                  </div>
                  <div class="pt-3 border-t border-slate-700/50 flex items-center justify-between text-xs text-slate-400">
                    <span>📍 \${c.recommendedSemester}</span>
                    <span class="px-2 py-0.5 rounded bg-slate-700/60 text-slate-300 font-medium">\${c.category}</span>
                  </div>
                </div>
              \`).join('')}
            </div>
          </div>
        \`;
      }
    </script>
  </body>
</html>
`,
  },
  {
    name: "wrangler.jsonc",
    path: "wrangler.jsonc",
    language: "json",
    description: "Konfigurasi deployment Cloudflare Workers dengan environment variable bindings.",
    content: `{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "astro-gemini-course-advisor",
  "main": "./dist/_worker.js/index.js",
  "compatibility_date": "2024-11-01",
  "compatibility_flags": [
    "nodejs_compat"
  ],
  "assets": {
    "binding": "ASSETS",
    "directory": "./dist"
  },
  "vars": {
    "APP_ENV": "production"
  }
  // Secrets seperti GEMINI_API_KEY ditambahkan via command:
  // npx wrangler secret put GEMINI_API_KEY
}
`,
  },
  {
    name: "tailwind.config.mjs",
    path: "tailwind.config.mjs",
    language: "javascript",
    description: "Konfigurasi tema Tailwind CSS berjiwa muda dengan warna dinamis dan tipografi modern.",
    content: `/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          900: '#312e81',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
`,
  },
];
