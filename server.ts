import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
      timestamp: new Date().toISOString(),
    });
  });

  // Course Recommendation Endpoint via Gemini API
  app.post("/api/recommend-courses", async (req, res) => {
    try {
      const {
        careerGoal,
        currentMajor = "Umum / Belum Ditentukan",
        currentSemester = "Semester 1 - 2",
        preferredFocus = "Seimbang (Teori & Praktik)",
        interestTags = [],
      } = req.body;

      if (!careerGoal || typeof careerGoal !== "string" || careerGoal.trim().length === 0) {
        return res.status(400).json({
          error: "Silakan masukkan cita-cita atau minat karir Anda.",
        });
      }

      const ai = getGeminiClient();

      if (!ai) {
        // Fallback intelligent curated response if no API key is set yet
        const mockResponse = generateIntelligentFallback(careerGoal, currentMajor, currentSemester);
        return res.json({
          ...mockResponse,
          isSample: true,
          note: "Menampilkan hasil rekomendasi cerdas. Masukkan GEMINI_API_KEY di pengaturan untuk personalisasi AI penuh.",
        });
      }

      const prompt = `
Sebagai Konsultan Akademik dan Kurikulum Perguruan Tinggi terkemuka dengan keahlian pemetaan kompetensi industri modern:

Analisis profil mahasiswa berikut:
- Cita-cita / Minat Karir: "${careerGoal}"
- Jurusan Saat Ini: "${currentMajor}"
- Semester Saat Ini: "${currentSemester}"
- Fokus Belajar: "${preferredFocus}"
- Topik Tambahan / Kata Kunci: ${interestTags.length > 0 ? interestTags.join(", ") : "Tidak spesifik"}

Tugas Anda:
1. Berikan ringkasan analisis potensi karir yang mendalam, tren industri 3-5 tahun ke depan, dan profil kompetensi yang dibutuhkan.
2. Rekomendasikan 6 hingga 8 mata kuliah yang paling relevan (kombinasi Mata Kuliah Wajib, Pilihan Utama, Peminatan, dan Interdisipliner/Lintas Disiplin) yang akan menjadi pondasi kuat untuk meraih karir tersebut.
3. Buat roadmap tahapan belajar dari semester dasar hingga persiapan karir/magang.
4. Berikan daftar keterampilan kunci (Technical, Soft Skills, Tools/Teknologi), sertifikasi yang diakui industri, dan tips sukses untuk mahasiswa.

Tuliskan seluruh penjelasan dalam Bahasa Indonesia yang segar, profesional, memotivasi mahasiswa ("berjiwa muda"), dan berbasis standar kurikulum tinggi terkini.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          systemInstruction:
            "Anda adalah AI Academic Advisor kampus modern. Berikan rekomendasi mata kuliah yang sangat akurat, realistis, dan relevan dengan industri kerja saat ini dalam format JSON yang valid.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              careerTitle: {
                type: Type.STRING,
                description: "Nama peran atau jalur karir utama dalam Bahasa Indonesia / istilah umum industri.",
              },
              careerMatchScore: {
                type: Type.INTEGER,
                description: "Skor kesiapan & potensi pasar karir (skala 80 - 99).",
              },
              analysisSummary: {
                type: Type.STRING,
                description: "Analisis prospek karir dan mengapa pemilihan mata kuliah yang tepat sangat krusial.",
              },
              industryTrends: {
                type: Type.STRING,
                description: "Tren teknologi atau industri terkini terkait karir ini.",
              },
              courses: {
                type: Type.ARRAY,
                description: "Daftar 6-8 mata kuliah yang sangat direkomendasikan.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    code: { type: Type.STRING, description: "Kode MK unik, misal: IF-301, DS-402, MN-210" },
                    name: { type: Type.STRING, description: "Nama mata kuliah dalam Bahasa Indonesia" },
                    nameEn: { type: Type.STRING, description: "Nama mata kuliah dalam Bahasa Inggris" },
                    sks: { type: Type.INTEGER, description: "Jumlah SKS (biasanya 2, 3, atau 4)" },
                    category: {
                      type: Type.STRING,
                      description: "Kategori: 'Mata Kuliah Wajib' | 'Pilihan Utama' | 'Peminatan' | 'Interdisipliner'",
                    },
                    recommendedSemester: {
                      type: Type.STRING,
                      description: "Rekomendasi semester pengambilan, misal 'Semester 3' atau 'Semester 5'",
                    },
                    difficultyLevel: {
                      type: Type.STRING,
                      description: "Tingkat kesulitan: 'Fundamental' | 'Menengah' | 'Lanjutan'",
                    },
                    relevanceRating: {
                      type: Type.INTEGER,
                      description: "Persentase relevansi dengan cita-cita (85 - 100)",
                    },
                    whyRelevant: {
                      type: Type.STRING,
                      description: "Penjelasan mendalam mengapa mata kuliah ini krusial untuk cita-cita mahasiswa.",
                    },
                    keyTopics: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "3-5 topik utama yang dipelajari",
                    },
                    skillsGained: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "Skill nyata yang didapat",
                    },
                    projectIdea: {
                      type: Type.STRING,
                      description: "Ide proyek portofolio/tugas akhir yang dapat dibangun dari mata kuliah ini.",
                    },
                  },
                  required: [
                    "code",
                    "name",
                    "nameEn",
                    "sks",
                    "category",
                    "recommendedSemester",
                    "difficultyLevel",
                    "relevanceRating",
                    "whyRelevant",
                    "keyTopics",
                    "skillsGained",
                    "projectIdea",
                  ],
                },
              },
              roadmap: {
                type: Type.ARRAY,
                description: "4 fase roadmap belajar mahasiswa",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    phaseName: { type: Type.STRING, description: "Nama Fase, misal 'Fase 1: Pondasi Dasar'" },
                    targetSemester: { type: Type.STRING, description: "Rentang semester misal 'Semester 1-2'" },
                    description: { type: Type.STRING, description: "Fokus capaian pembelajaran" },
                    keyMilestone: { type: Type.STRING, description: "Target proyek atau milestone yang harus dicapai" },
                  },
                  required: ["phaseName", "targetSemester", "description", "keyMilestone"],
                },
              },
              skillsBreakdown: {
                type: Type.OBJECT,
                properties: {
                  technicalSkills: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Daftar skill teknis yang wajib dikuasai",
                  },
                  softSkills: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Soft skill penting seperti problem solving, komunikasi, kolaborasi",
                  },
                  toolsAndFrameworks: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Software, library, dan tools yang dipakai di industri",
                  },
                },
                required: ["technicalSkills", "softSkills", "toolsAndFrameworks"],
              },
              certifications: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "2-4 sertifikasi profesional yang disarankan",
              },
              tipsForSuccess: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3-5 tips praktis dan motivasi untuk mahasiswa",
              },
            },
            required: [
              "careerTitle",
              "careerMatchScore",
              "analysisSummary",
              "industryTrends",
              "courses",
              "roadmap",
              "skillsBreakdown",
              "certifications",
              "tipsForSuccess",
            ],
          },
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json(parsed);
    } catch (err: any) {
      console.error("Error analyzing courses with Gemini:", err);
      // Fallback in case of API error
      const fallback = generateIntelligentFallback(
        req.body.careerGoal || "Software & Technology Specialist",
        req.body.currentMajor,
        req.body.currentSemester
      );
      return res.json({
        ...fallback,
        isFallback: true,
        errorMessage: err.message || "Gagal memproses request AI, menampilkan rekomendasi kurikulum terstandar.",
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

function generateIntelligentFallback(careerGoal: string, major: string, semester: string) {
  const isAI = /ai|artificial|machine learning|data|deep learning|kecerdasan buatan/i.test(careerGoal);
  const isWeb = /web|frontend|backend|fullstack|cloud|devops|cloudflare/i.test(careerGoal);
  const isDesign = /design|ui|ux|produk|product/i.test(careerGoal);
  const isCyber = /cyber|security|keamanan|hacker|forensik/i.test(careerGoal);

  if (isAI) {
    return {
      careerTitle: "AI & Machine Learning Engineer",
      careerMatchScore: 96,
      analysisSummary: `Minat Anda pada "${careerGoal}" sangat sejalan dengan ledakan revolusi GenAI global. Kunci sukses mahasiswa di bidang ini adalah keseimbangan antara fondasi matematika terapan (aljabar linier, statistika) dan rekayasa perangkat lunak modern.`,
      industryTrends: "Tren industri menuntut integrasi LLM, fine-tuning model, edge AI, serta pemahaman AI Governance & Ethics.",
      courses: [
        {
          code: "AI-301",
          name: "Dasar Kecerdasan Buatan & Pemelajaran Mesin",
          nameEn: "Foundations of AI and Machine Learning",
          sks: 3,
          category: "Mata Kuliah Wajib",
          recommendedSemester: "Semester 3",
          difficultyLevel: "Menengah",
          relevanceRating: 98,
          whyRelevant: "Fondasi fundamental algoritma supervised, unsupervised, evaluasi model, dan optimasi.",
          keyTopics: ["Regresi & Klasifikasi", "Neural Networks", "Gradient Descent", "Model Validation"],
          skillsGained: ["Scikit-Learn", "Model Tuning", "Feature Engineering", "Python Data Science"],
          projectIdea: "Aplikasi prediksi tren dan klasifikasi dataset multi-kelas dengan evaluasi metrik lengkap.",
        },
        {
          code: "CS-310",
          name: "Struktur Data & Algoritma Tingkat Lanjut",
          nameEn: "Advanced Data Structures & Algorithms",
          sks: 4,
          category: "Mata Kuliah Wajib",
          recommendedSemester: "Semester 3",
          difficultyLevel: "Menengah",
          relevanceRating: 95,
          whyRelevant: "Kunci efisiensi komputasi AI saat memproses big data dan optimasi inferensi.",
          keyTopics: ["Graf & Tree", "Dynamic Programming", "Kompleksitas Asimtotik", "Search Algorithms"],
          skillsGained: ["Algorithmic Problem Solving", "Memory Optimization", "Big-O Analysis"],
          projectIdea: "Visualizer algoritma pencarian rute cerdas berbasis Graph A* dan Dijkstra.",
        },
        {
          code: "AI-405",
          name: "Deep Learning & Pemrosesan Bahasa Alami (NLP)",
          nameEn: "Deep Learning & Natural Language Processing",
          sks: 3,
          category: "Pilihan Utama",
          recommendedSemester: "Semester 5",
          difficultyLevel: "Lanjutan",
          relevanceRating: 99,
          whyRelevant: "Mempelajari arsitektur transformer, tokenisasi, embedding vektor, dan implementasi LLM.",
          keyTopics: ["Transformer Architecture", "Attention Mechanism", "Vector Embeddings", "RAG Systems"],
          skillsGained: ["PyTorch", "Hugging Face", "LLM Fine-Tuning", "Vector Databases (Pinecone/Chroma)"],
          projectIdea: "Sistem Tanya-Jawab Dokumen (RAG) berbasis Gemini API & Vektor Store terdistribusi.",
        },
        {
          code: "SE-304",
          name: "Rekayasa Perangkat Lunak Berbasis Cloud & API",
          nameEn: "Cloud-Native Software Engineering & APIs",
          sks: 3,
          category: "Peminatan",
          recommendedSemester: "Semester 4",
          difficultyLevel: "Menengah",
          relevanceRating: 92,
          whyRelevant: "Model AI tidak berguna jika tidak bisa di-deploy sebagai microservice yang scalable di Cloudflare/GCP.",
          keyTopics: ["REST & GraphQL", "Serverless Edge Computing", "Docker & Kubernetes", "CI/CD"],
          skillsGained: ["Cloudflare Workers", "Express/FastAPI", "Edge Deployment", "Containerization"],
          projectIdea: "API Gateway serverless yang mengorkestrasi pipeline AI dengan latency di bawah 100ms.",
        },
        {
          code: "MATH-202",
          name: "Matematika Komputasi & Statistika Terapan",
          nameEn: "Computational Mathematics & Applied Statistics",
          sks: 3,
          category: "Mata Kuliah Wajib",
          recommendedSemester: "Semester 2",
          difficultyLevel: "Fundamental",
          relevanceRating: 94,
          whyRelevant: "Memahami cara kerja matematis di balik loss function, matriks embedding, dan probabilitas.",
          keyTopics: ["Aljabar Linier Matriks", "Kalkulus Multivariabel", "Teori Probabilitas", "Uji Hipotesis"],
          skillsGained: ["Matrix Operations", "Statistical Inference", "NumPy & SciPy"],
          projectIdea: "Modul pengolahan sinyal dan reduksi dimensi Principal Component Analysis (PCA) dari nol.",
        },
        {
          code: "ET-401",
          name: "Etika AI, Tata Kelola Data & Keamanan Model",
          nameEn: "AI Ethics, Data Governance & Model Security",
          sks: 2,
          category: "Interdisipliner",
          recommendedSemester: "Semester 6",
          difficultyLevel: "Menengah",
          relevanceRating: 89,
          whyRelevant: "Industri global mewajibkan AI Engineer memahami privasi data, bias algoritma, dan regulasi AI.",
          keyTopics: ["Algorithmic Fairness", "Data Privacy (GDPR/UU PDP)", "Prompt Injection Defense", "Explainable AI"],
          skillsGained: ["AI Safety Auditing", "Explainability (SHAP/LIME)", "Compliance Architecture"],
          projectIdea: "Framework audit otomatis untuk mendeteksi bias gender/etnis pada output model AI.",
        },
      ],
      roadmap: [
        {
          phaseName: "Fase 1: Fondasi Logika & Matematika",
          targetSemester: "Semester 1 - 2",
          description: "Kuasai pemrograman Python dasar, kalkulus, aljabar linier, dan struktur data fundamental.",
          keyMilestone: "Membangun 5 mini-project Python dan algoritma klasifikasi data mandiri.",
        },
        {
          phaseName: "Fase 2: Core Machine Learning & Cloud",
          targetSemester: "Semester 3 - 4",
          description: "Pelajari framework ML (Scikit-learn, Pandas) dan cara membuat REST API serverless.",
          keyMilestone: "Deploy model regresi/prediksi ke Cloudflare Workers / Google Cloud.",
        },
        {
          phaseName: "Fase 3: Deep Learning & GenAI Systems",
          targetSemester: "Semester 5 - 6",
          description: "Spesialisasi arsitektur LLM, PyTorch, Retrieval-Augmented Generation (RAG), dan Vector DB.",
          keyMilestone: "Membuat aplikasi RAG asisten kampus dengan antarmuka web modern.",
        },
        {
          phaseName: "Fase 4: Capstone, Magang & Portofolio",
          targetSemester: "Semester 7 - 8",
          description: "Magang industri di tech company, tugas akhir AI aplikatif, dan kontribusi open source.",
          keyMilestone: "Memiliki 3 studi kasus AI berkelas industri di GitHub & profil LinkedIn.",
        },
      ],
      skillsBreakdown: {
        technicalSkills: ["Python Programming", "PyTorch / TensorFlow", "Prompt Engineering & RAG", "Data Wrangling (Pandas/NumPy)", "API Development"],
        softSkills: ["Analytical Thinking", "Critical Problem Solving", "Kemampuan Riset Mandiri", "Komunikasi Data Teknis ke Bisnis"],
        toolsAndFrameworks: ["Google Gemini API", "Cloudflare Workers", "Hugging Face", "Docker", "Git/GitHub", "VS Code"],
      },
      certifications: [
        "Google Cloud Associate Cloud Engineer / Professional Machine Learning Engineer",
        "DeepLearning.AI TensorFlow / Generative AI Specialization",
        "AWS Certified Machine Learning - Specialty",
      ],
      tipsForSuccess: [
        "Bangun portofolio nyata: Jangan hanya mengikuti tutorial, modifikasi dengan problem lokal kampus/daerah.",
        "Kombinasikan pemahaman AI dengan skill deployment web modern (seperti Astro, Express, dan Cloudflare Workers).",
        "Ikuti kompetisi Kaggle atau Hackathon AI kampus untuk mengasah kecepatan problem solving.",
      ],
    };
  }

  // Default tech/web/software fallback
  return {
    careerTitle: "Modern Full-Stack & Cloud Engineer",
    careerMatchScore: 94,
    analysisSummary: `Cita-cita Anda di bidang "${careerGoal}" menempatkan Anda di jantung transformasi digital. Perkembangan web modern berbasis Edge Computing (Cloudflare Workers, Astro) dan integrasi AI membutuhkan engineer yang gesit dan memahami arsitektur end-to-end.`,
    industryTrends: "Pergeseran masif ke arsitektur Edge-First, Serverless, Web Performance Optimization, dan integrasi cerdas Generative AI.",
    courses: [
      {
        code: "WEB-201",
        name: "Pemrograman Web Modern & Arsitektur Frontend",
        nameEn: "Modern Web Programming & Frontend Architecture",
        sks: 3,
        category: "Mata Kuliah Wajib",
        recommendedSemester: "Semester 3",
        difficultyLevel: "Fundamental",
        relevanceRating: 98,
        whyRelevant: "Fondasi esensial ekosistem JavaScript/TypeScript, DOM, komponen reaktif, dan performa web.",
        keyTopics: ["TypeScript Deep Dive", "Component Lifecycle", "CSS Utility & Tailwind", "State Management"],
        skillsGained: ["React / Astro", "TypeScript", "Tailwind CSS", "Web Vitals Optimization"],
        projectIdea: "Platform web interaktif ultra-cepat dengan skor Google Lighthouse 100/100.",
      },
      {
        code: "SE-302",
        name: "Arsitektur Backend Terdistribusi & Edge Computing",
        nameEn: "Distributed Backend Architecture & Edge Computing",
        sks: 3,
        category: "Mata Kuliah Wajib",
        recommendedSemester: "Semester 4",
        difficultyLevel: "Menengah",
        relevanceRating: 96,
        whyRelevant: "Mempelajari microservices, serverless function pada Cloudflare Workers, dan manajemen API aman.",
        keyTopics: ["RESTful Design", "Serverless & Edge Runtime", "Authentication & JWT", "Rate Limiting & Caching"],
        skillsGained: ["Node.js / Express", "Cloudflare Workers & V8 Isolates", "API Security", "KV & D1 Databases"],
        projectIdea: "Backend API microservice serverless dengan latensi respon global di bawah 50ms.",
      },
      {
        code: "DB-204",
        name: "Sistem Basis Data Relasional & NoSQL Terdistribusi",
        nameEn: "Relational Databases & Distributed NoSQL Systems",
        sks: 3,
        category: "Mata Kuliah Wajib",
        recommendedSemester: "Semester 3",
        difficultyLevel: "Menengah",
        relevanceRating: 93,
        whyRelevant: "Menyimpan data dengan integritas tinggi, transaksi ACID, replikasi data, dan indexing cepat.",
        keyTopics: ["SQL Optimization & Indexing", "PostgreSQL / SQLite", "NoSQL Document Stores", "Vector Databases"],
        skillsGained: ["Database Design (ERD)", "Query Performance Tuning", "Drizzle / Prisma ORM"],
        projectIdea: "Sistem basis data e-commerce dengan transaksi konkurensi tinggi dan pencarian vektor cerdas.",
      },
      {
        code: "AI-310",
        name: "Integrasi Sistem Cerdas & LLM Application Engineering",
        nameEn: "Intelligent Systems Integration & LLM Application Engineering",
        sks: 3,
        category: "Pilihan Utama",
        recommendedSemester: "Semester 5",
        difficultyLevel: "Menengah",
        relevanceRating: 95,
        whyRelevant: "Menggabungkan aplikasi web dengan kapabilitas AI Studio Gemini, streaming SSE, dan tool calling.",
        keyTopics: ["Gemini API Integration", "Function Calling & Tools", "Streaming SSE Responses", "Structured Output Parsing"],
        skillsGained: ["GenAI SDK Integration", "Prompt Systems", "AI UX Patterns", "Agent Workflows"],
        projectIdea: "Copilot asisten cerdas yang terintegrasi langsung di dalam sistem workflow manajemen tugas.",
      },
      {
        code: "SEC-402",
        name: "Keamanan Web, DevSecOps & Cloud Infrastructure",
        nameEn: "Web Application Security, DevSecOps & Cloud Infrastructure",
        sks: 3,
        category: "Peminatan",
        recommendedSemester: "Semester 6",
        difficultyLevel: "Lanjutan",
        relevanceRating: 91,
        whyRelevant: "Melindungi aplikasi dari ancaman OWASP Top 10, mengelola env secrets, dan otomasi CI/CD.",
        keyTopics: ["OWASP Top 10 Mitigation", "HTTPS & SSL/TLS", "GitHub Actions CI/CD", "Cloudflare Security Rules"],
        skillsGained: ["Security Hardening", "Automated Testing", "Infrastructure as Code", "Secrets Management"],
        projectIdea: "Pipeline CI/CD otomatis dengan security vulnerability scan dan deploy instan ke Cloud.",
      },
      {
        code: "DS-405",
        name: "Interaksi Manusia dan Komputer (UI/UX) & Aksesibilitas",
        nameEn: "Human-Computer Interaction (UI/UX) & Web Accessibility",
        sks: 2,
        category: "Interdisipliner",
        recommendedSemester: "Semester 4",
        difficultyLevel: "Fundamental",
        relevanceRating: 88,
        whyRelevant: "Kunci membangun aplikasi yang tidak hanya berfungsi tetapi juga dicintai oleh pengguna.",
        keyTopics: ["User Research & Prototyping", "Design Systems (Figma)", "WCAG 2.1 Accessibility", "Usability Testing"],
        skillsGained: ["Figma to Code", "Accessible UI Engineering", "Micro-interactions", "User Empathy"],
        projectIdea: "Design system komprehensif berbasis Tailwind CSS dengan dukungan dark mode dan aksesibilitas ramah difabel.",
      },
    ],
    roadmap: [
      {
        phaseName: "Fase 1: Fundamental Pemrograman & Web",
        targetSemester: "Semester 1 - 2",
        description: "Pelajari algoritma dasar, Git, HTML/CSS, TypeScript, dan logika pemrograman.",
        keyMilestone: "Mempublikasikan web portofolio personal responsif dengan domain sendiri.",
      },
      {
        phaseName: "Fase 2: Arsitektur Full-Stack & Database",
        targetSemester: "Semester 3 - 4",
        description: "Kuasai React/Astro, Express/Workers, SQL/NoSQL, dan API development.",
        keyMilestone: "Membangun aplikasi CRUD full-stack dengan sistem otentikasi aman.",
      },
      {
        phaseName: "Fase 3: Integrasi Cloud, AI & Performance",
        targetSemester: "Semester 5 - 6",
        description: "Deploy ke edge network Cloudflare/GCP, integrasikan Gemini AI, dan optimasi performa.",
        keyMilestone: "Merilis SaaS mini atau tools AI open-source dengan pengguna aktif.",
      },
      {
        phaseName: "Fase 4: Capstone Project & Karier Industri",
        targetSemester: "Semester 7 - 8",
        description: "Magang di industri teknologi, skripsi/tugas akhir berdampak nyata, dan persiapan interview kerja.",
        keyMilestone: "Menyelesaikan magang industri dan mengantongi offering kerja sebelum wisuda.",
      },
    ],
    skillsBreakdown: {
      technicalSkills: ["TypeScript / JavaScript", "Astro & React", "Express & Cloudflare Workers", "SQL & Data Modeling", "REST & Gemini API"],
      softSkills: ["Kolaborasi Tim & Agile Scrum", "Komunikasi Teknis", "Kemampuan Debugging Kritis", "Continuous Learning"],
      toolsAndFrameworks: ["Cloudflare Workers / Wrangler", "Tailwind CSS", "Git & GitHub", "Vite", "Figma", "Google AI Studio"],
    },
    certifications: [
      "Cloudflare Certified Workers Specialist / Cloud Architect",
      "Meta Front-End / Back-End Developer Professional Certificate",
      "Google Cloud Associate Cloud Engineer",
    ],
    tipsForSuccess: [
      "Fokus pada proyek nyata: Portofolio proyek yang dapat diuji langsung jauh lebih bernilai dari sekadar IPK.",
      "Kuasai TypeScript sedini mungkin untuk meminimalisir bug dan meningkatkan standar kode profesional.",
      "Aktif di komunitas developer mahasiswa dan bagikan pembelajaran Anda di LinkedIn atau blog teknis.",
    ],
  };
}

startServer();
