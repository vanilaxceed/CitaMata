export interface QuickPrompt {
  id: string;
  title: string;
  category: string;
  text: string;
  major: string;
  tags: string[];
}

export const SAMPLE_CAREER_PROMPTS: QuickPrompt[] = [
  {
    id: "ai-engineer",
    title: "AI & Machine Learning Engineer",
    category: "Teknologi & AI",
    text: "Saya ingin menjadi AI Engineer yang mampu membangun sistem NLP lokal Bahasa Indonesia, mengintegrasikan Large Language Model (LLM), serta mendeploy model AI secara scalable di cloud infrastructure.",
    major: "Teknik Informatika / Ilmu Komputer",
    tags: ["Artificial Intelligence", "Python", "Deep Learning", "LLM", "Cloud"],
  },
  {
    id: "cloud-fullstack",
    title: "Modern Fullstack & Cloud Architect",
    category: "Software Engineering",
    text: "Bercita-cita menjadi Full-Stack Web Developer yang menguasai ekosistem TypeScript, serverless architecture di Cloudflare Workers, microservices, dan performa web ultra-cepat.",
    major: "Sistem Informasi / Rekayasa Perangkat Lunak",
    tags: ["TypeScript", "Cloudflare Workers", "React/Astro", "Backend", "API"],
  },
  {
    id: "uiux-product",
    title: "UI/UX & Digital Product Designer",
    category: "Desain & Produk",
    text: "Tertarik berkarir sebagai Product Designer yang mahir merancang user research, design system di Figma, interaksi pengguna berorientasi aksesibilitas, dan bekerja berdampingan dengan developer.",
    major: "Desain Komunikasi Visual / Sistem Informasi",
    tags: ["UI/UX Design", "Figma", "User Research", "Design System", "Aksesibilitas"],
  },
  {
    id: "data-analyst-fintech",
    title: "Data Analyst & Fintech Strategist",
    category: "Data & Keuangan",
    text: "Ingin bekerja di industri Fintech / E-commerce sebagai Data Analyst yang ahli SQL, visualisasi data, analisis risiko kredit, dan pengambilan keputusan berbasis data perilaku pengguna.",
    major: "Sains Data / Statistika / Manajemen Bisnis",
    tags: ["SQL", "Data Analytics", "Fintech", "Business Intelligence", "Python"],
  },
  {
    id: "cyber-security",
    title: "Cybersecurity & Ethical Hacker",
    category: "Keamanan Siber",
    text: "Bercita-cita menjadi Cyber Security Analyst & Penetration Tester yang mampu mengamankan infrastruktur web, mendeteksi kerentanan OWASP, dan merancang mitigasi cyber incident di institusi perbankan.",
    major: "Teknik Komputer / Cyber Security",
    tags: ["Penetration Testing", "Network Security", "Cryptography", "DevSecOps"],
  },
  {
    id: "game-developer",
    title: "Gameplay Programmer & Game Designer",
    category: "Game & Media Interaktif",
    text: "Ingin membuat game indie dan bekerja di studio game internasional sebagai Gameplay Programmer yang menguasai matematika 3D, physics engine, shader programming, dan AI perilaku NPC.",
    major: "Teknik Informatika / Game Development",
    tags: ["Game Engine", "C# / C++", "Computer Graphics", "AI for Games", "3D Math"],
  },
];

export const MAJORS_LIST = [
  "Teknik Informatika",
  "Sistem Informasi",
  "Ilmu Komputer",
  "Sains Data / Data Science",
  "Teknik Komputer / Elektro",
  "Rekayasa Perangkat Lunak",
  "Desain Komunikasi Visual (DKV)",
  "Manajemen & Bisnis Digital",
  "Statistika & Matematika",
  "Teknik Industri",
  "Jurusan Lainnya",
];

export const SEMESTER_LIST = [
  "Semester 1 - 2 (Tingkat Awal / Fundamental)",
  "Semester 3 - 4 (Tingkat Menengah / Eksplorasi)",
  "Semester 5 - 6 (Tingkat Lanjut / Penjurusan & Magang)",
  "Semester 7 - 8+ (Tingkat Akhir / Skripsi & Karier)",
];

export const FOCUS_LIST = [
  "Seimbang (Teori Fundamental & Praktik Portofolio)",
  "Praktik Portofolio & Siap Kerja Cepat",
  "Teori Mendalam & Riset Akademik",
  "Interdisipliner / Bisnis & Teknologi",
];
