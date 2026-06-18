import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Trophy,
  Calendar,
  Wifi,
  Database,
  Globe,
  Figma as FigmaIcon,
  Code2,
  Server,
  Cpu,
  Triangle,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const navLinks = [
  { label: "Tentang Saya", href: "#kenalan" },
  { label: "Penguasaan Bahasa", href: "#techstack" },
  { label: "Projek", href: "#projek" },
  { label: "Kontak", href: "#kontak" },
];

const techStack = [
  { name: "React.js", icon: <Code2 size={26} />, color: "#0ea5e9", bg: "#e0f2fe" },
  { name: "Next.js", icon: <Triangle size={26} />, color: "#334155", bg: "#f1f5f9" },
  { name: "JavaScript", icon: <Code2 size={26} />, color: "#b45309", bg: "#fef3c7" },
  { name: "Node.js", icon: <Server size={26} />, color: "#16a34a", bg: "#dcfce7" },
  { name: "Laravel", icon: <Code2 size={26} />, color: "#ef4444", bg: "#fee2e2" },
  { name: "IoT ESP32/MQTT", icon: <Cpu size={26} />, color: "#0284c7", bg: "#e0f2fe" },
  { name: "MySQL", icon: <Database size={26} />, color: "#1d4ed8", bg: "#dbeafe" },
  { name: "MongoDB", icon: <Database size={26} />, color: "#15803d", bg: "#dcfce7" },
  { name: "Figma", icon: <FigmaIcon size={26} />, color: "#dc2626", bg: "#fee2e2" },
];

const projects = [
  {
    year: 2026,
    title: "EcoSense",
    role: "Full-Stack Developer Intern",
    company: "PT Matra Kreasi Mandiri",
    award: null,
    tags: ["JavaScript", "IoT", "MQTT", "Figma", "Frontend"],
    description:
      "Mengembangkan sistem Web Monitoring & Control IoT menggunakan JavaScript, mendesain UI/UX dengan Figma, membuat frontend responsif, serta mengintegrasikan MQTT broker untuk komunikasi data real-time perangkat IoT.",
    links: null,
    photoCount: 3,
    images: [
      "/dashboard (user) FIX living room.png",
      "/kendali perangkat 1.png",
      "/Detail_pengaduan homeowner.jpg"
    ]
  },
  {
    year: 2025,
    title: "PlantVision",
    role: "Full-Stack Developer & DevOps",
    company: "Projek Kampus",
    award: null,
    tags: ["Machine Learning", "Robotika", "Frontend", "DevOps", "3D Design"],
    description:
      "Sistem deteksi penyakit daun jeruk dan web monitoring menggunakan Machine Learning dan Robotika. Bertanggung jawab pada frontend, gambar teknik 3D, dan integrasi hosting web.",
    links: { web: "https://plant-vision-ten.vercel.app/" },
    photoCount: 2,
    images: [
      "/Screenshot 2026-06-18 235220.png",
      "/Screenshot 2026-06-18 235245.png"
    ]
  },
  {
    year: 2025,
    title: "Asli Bogor",
    role: "Frontend Developer",
    company: null,
    award: "Juara 3 Web Development – Multimedia In Action (MIA) oleh UPNVJ",
    tags: ["Backend", "Marketplace", "UMKM", "Web"],
    description:
      "Mendevelop dan mengembangkan platform website Marketplace khusus untuk UMKM lokal Bogor.",
    links: { web: "https://asli-bogor-v3.vercel.app/" },
    photoCount: 3,
    images: [
      "/Screenshot 2026-06-18 234521.png",
      "/Screenshot 2026-06-18 234606.png",
      "/Screenshot 2026-06-18 234716.png"
    ]
  },
  {
    year: 2025,
    title: "Bijak Sampah",
    role: "Frontend Developer",
    company: null,
    award: "Juara 3 Web Development – Technology Innovative Challenge 8.0 oleh UNEJ",
    tags: ["Frontend", "IoT", "Bank Sampah", "Web"],
    description:
      "Mengembangkan website Bank Sampah yang terintegrasi langsung dengan ekosistem perangkat IoT.",
    links: null,
    photoCount: 4,
    images: [
      "/Dashboard (1).png",
      "/Dashboard -Nasabah.png",
      "/PoinMu- User Biasa.png",
      "/Registrasi-Nasabah.png"
    ],
  },
  {
    year: 2022,
    title: "NdaruApp",
    role: "Chief Executive Officer (CEO)",
    company: null,
    award: "Juara 2 ASTEC Nasional Bidang Business Plan oleh Al Hikmah",
    tags: ["Mobile App", "Perikanan", "Business Plan"],
    description:
      "Membuat NdaruApp, sebuah aplikasi mobile inovatif penghubung tambak ikan langsung dengan konsumen.",
    links: null,
    photoCount: 4,
    images: [
      "/iPhone 11 Pro Max - 17.png",
      "/iPhone 11 Pro Max - 8.png",
      "/iPhone 11 Pro Max - 6.png",
      "/iPhone 11 Pro Max - 13.png"
    ],
    isApp: true,
  },
  {
    year: 2022,
    title: "Si Kurir",
    role: "Chief Executive Officer (CEO)",
    company: null,
    award: "Juara 3 PLAYBOX Season III Tingkat Nasional oleh IT Telkom Surabaya",
    tags: ["Mobile App", "Logistik", "Pengiriman"],
    description:
      "Aplikasi berbasis mobile untuk layanan pengiriman paket dengan mudah, cepat, dan fleksibel.",
    links: null,
    photoCount: 4,
    images: [
      "/Splash Screen (1).png",
      "/Home Screen (3).png",
      "/Process.png",
      "/Wooden Hand iPhone 12 Pro.png"
    ],
    isApp: true,
  },
  {
    year: 2021,
    title: "Si Warung",
    role: "Chief Executive Officer (CEO)",
    company: null,
    award: "Juara 2 FIKSI Nasional oleh Puspresnas Kemendikbud",
    tags: ["Mobile App", "FnB", "Kuliner Lokal"],
    description:
      "Aplikasi mobile berbasis FnB yang menghubungkan pelaku usaha kuliner dengan konsumen untuk membangkitkan daya tarik kuliner lokal Indonesia.",
    links: null,
    photoCount: 5,
    images: [
      "/Splash Screen.png",
      "/Home (8).png",
      "/GPS Screen 1.png",
      "/Tim Management.png",
      "/Home Screen - Kurir.png"
    ],
    isApp: true,
  },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useSectionInView(threshold = 0.15) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: threshold });
  return { ref, inView };
}

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useSectionInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Photo Slider ─────────────────────────────────────────────────────────────

function PhotoSlider({ count, title, images, isApp }: { count: number; title: string; images?: string[]; isApp?: boolean }) {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c - 1 + count) % count);
  const next = () => setCurrent((c) => (c + 1) % count);

  return (
    <div className="relative w-full">
      <div className="overflow-hidden rounded-xl">
        <motion.div
          className="flex gap-3"
          animate={{ x: `calc(-${current} * (33.333% + 0.75rem))` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {Array.from({ length: count }).map((_, i) => {
            const isTimManagement = images && images[i] && images[i].includes('Tim Management');
            const aspectClass = isTimManagement ? 'aspect-video' : (isApp ? 'aspect-[9/16]' : 'aspect-video');
            return (
              <div
                key={i}
                className={`flex-shrink-0 w-1/3 ${aspectClass} rounded-xl flex items-center justify-center overflow-hidden relative`}
                style={{
                  background: "linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)",
                  border: "1.5px dashed #bfdbfe",
                }}
              >
                {images && images[i] ? (
                  <img src={images[i]} alt={`${title} screenshot ${i + 1}`} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-blue-300">
                    <div className="w-9 h-9 rounded-lg border-2 border-dashed border-blue-200 flex items-center justify-center">
                      <Globe size={16} className="text-blue-300" />
                    </div>
                    <span className="text-xs font-mono text-blue-300 text-center px-1">
                      {title} #{i + 1}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>

      {count > 3 && (
        <div className="flex items-center justify-between mt-3">
          <div className="flex gap-1.5">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="transition-all duration-300"
                style={{
                  width: i === current ? "22px" : "7px",
                  height: "7px",
                  borderRadius: "4px",
                  background: i === current ? "#3b82f6" : "#bfdbfe",
                }}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={prev}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-md"
              style={{
                background: "#eff6ff",
                border: "1px solid #bfdbfe",
              }}
            >
              <ChevronLeft size={14} className="text-blue-500" />
            </button>
            <button
              onClick={next}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-md"
              style={{
                background: "#eff6ff",
                border: "1px solid #bfdbfe",
              }}
            >
              <ChevronRight size={14} className="text-blue-500" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const { ref, inView } = useSectionInView(0.08);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl overflow-hidden transition-shadow duration-300 hover:shadow-xl"
      style={{
        background: "rgba(255,255,255,0.8)",
        border: "1px solid rgba(147,197,253,0.4)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: "0 2px 16px rgba(59,130,246,0.07)",
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background: "linear-gradient(90deg, #3b82f6 0%, #60a5fa 50%, #93c5fd 100%)",
        }}
      />

      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full font-medium"
                style={{
                  background: "#dbeafe",
                  color: "#1d4ed8",
                  border: "1px solid #bfdbfe",
                }}
              >
                <Calendar size={11} />
                {project.year}
              </span>
              {project.award && (
                <span
                  className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{
                    background: "#fef9c3",
                    border: "1px solid #fde68a",
                    color: "#92400e",
                  }}
                >
                  <Trophy size={11} />
                  Penghargaan
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold mb-1" style={{ color: "#1e2d5a" }}>
              {project.title}
            </h3>
            <p className="text-sm font-semibold" style={{ color: "#3b82f6" }}>
              {project.role}
              {project.company && (
                <span className="font-normal text-slate-400"> · {project.company}</span>
              )}
            </p>
          </div>

          {project.links && (
            <div className="flex gap-2 shrink-0">
              {(project.links as any).github && (
                <a
                  href={(project.links as any).github}
                  className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
                  style={{
                    background: "#f1f5f9",
                    border: "1px solid #e2e8f0",
                    color: "#475569",
                  }}
                >
                  <Github size={13} /> GitHub
                </a>
              )}
              {(project.links as any).web && (
                <a
                  href={(project.links as any).web}
                  className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
                  style={{
                    background: "#3b82f6",
                    color: "#ffffff",
                  }}
                >
                  <ExternalLink size={13} /> Live
                </a>
              )}
            </div>
          )}
        </div>

        {/* Award banner */}
        {project.award && (
          <div
            className="mb-5 px-4 py-3 rounded-xl text-xs font-medium flex items-start gap-2"
            style={{
              background: "#fefce8",
              border: "1px solid #fde68a",
              color: "#78350f",
            }}
          >
            <Trophy size={13} className="mt-0.5 shrink-0 text-amber-500" />
            {project.award}
          </div>
        )}

        {/* Description */}
        <p className="text-sm leading-relaxed mb-5" style={{ color: "#4a5f8a" }}>
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full font-mono"
              style={{
                background: "#eff6ff",
                border: "1px solid #bfdbfe",
                color: "#2563eb",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Photo Slider */}
        <div
          className="p-4 rounded-xl"
          style={{
            background: "#f8faff",
            border: "1px solid #e0eaff",
          }}
        >
          <p className="text-xs font-mono text-blue-300 mb-3 uppercase tracking-wider">
            Screenshots / Preview
          </p>
          <PhotoSlider count={project.photoCount} title={project.title} images={(project as any).images} isApp={(project as any).isApp} />
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden"
      style={{
        background: "linear-gradient(160deg, #f0f6ff 0%, #f5f8ff 40%, #edf2ff 70%, #f8faff 100%)",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        color: "#1e2d5a",
      }}
    >
      {/* Soft ambient blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full"
          style={{
            width: "700px",
            height: "700px",
            top: "-200px",
            right: "-150px",
            background: "radial-gradient(circle, rgba(147,197,253,0.25) 0%, transparent 70%)",
            filter: "blur(70px)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "600px",
            height: "600px",
            bottom: "10%",
            left: "-150px",
            background: "radial-gradient(circle, rgba(191,219,254,0.2) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "400px",
            height: "400px",
            top: "55%",
            right: "5%",
            background: "radial-gradient(circle, rgba(224,242,254,0.3) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
      </div>

      {/* Subtle dot grid */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(147,197,253,0.3) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          opacity: 0.4,
        }}
      />

      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(255,255,255,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(147,197,253,0.4)" : "none",
          boxShadow: scrolled ? "0 2px 20px rgba(59,130,246,0.08)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <motion.button
            onClick={() => scrollTo("#kenalan")}
            className="font-bold text-xl tracking-tight"
            whileHover={{ scale: 1.05 }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 60%, #60a5fa 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Aisyah
            </span>
          </motion.button>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 hover:bg-blue-50 hover:text-blue-600"
                style={{ color: "#4a5f8a" }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="w-5 flex flex-col gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="block h-0.5 rounded transition-all duration-300"
                  style={{
                    background: "#3b82f6",
                    transform:
                      mobileMenuOpen && i === 0
                        ? "rotate(45deg) translate(2px, 3px)"
                        : mobileMenuOpen && i === 2
                          ? "rotate(-45deg) translate(2px, -3px)"
                          : "",
                    opacity: mobileMenuOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </div>
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden px-6 pb-4"
            style={{
              background: "rgba(255,255,255,0.95)",
              borderBottom: "1px solid #dbeafe",
            }}
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left px-4 py-3 text-sm rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </motion.header>

      {/* ── HERO / KENALAN ─────────────────────────────────────────── */}
      <section id="kenalan" className="relative min-h-screen flex items-center pt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center gap-2 mb-6"
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "#22c55e", boxShadow: "0 0 6px #22c55e" }}
                />
                <span className="text-sm font-mono font-medium" style={{ color: "#16a34a" }}>
                  Tersedia untuk Kolaborasi
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4"
              >
                <span className="block" style={{ color: "#1e2d5a" }}>Aisyah</span>
                <span
                  className="block"
                  style={{
                    background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #60a5fa 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Putri Harmelia
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mb-6"
              >
                <p className="text-base font-bold mb-0.5" style={{ color: "#2563eb" }}>
                  Mahasiswa Teknologi Rekayasa Komputer
                </p>
                <p className="text-sm font-mono" style={{ color: "#60a5fa" }}>
                  IPB University · Bogor, Indonesia
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="text-base leading-relaxed mb-4 max-w-xl"
                style={{ color: "#4a5f8a" }}
              >
                Tech Leader berpengalaman dengan rekam jejak sebagai{" "}
                <strong style={{ color: "#1e2d5a" }}>Full-Stack Developer</strong> dan{" "}
                <strong style={{ color: "#1e2d5a" }}>IoT Developer</strong>. Berpengalaman memimpin
                tim dalam kompetisi teknologi nasional serta mengembangkan solusi digital
                inovatif dari konsep hingga produksi.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="flex flex-wrap gap-2 mb-8"
              >
                {["Tech Leader", "Full-Stack Dev", "IoT Developer", "UI/UX Design"].map((b) => (
                  <span
                    key={b}
                    className="text-xs px-3 py-1.5 rounded-full font-semibold"
                    style={{
                      background: "#eff6ff",
                      border: "1px solid #bfdbfe",
                      color: "#2563eb",
                    }}
                  >
                    {b}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex flex-wrap gap-3"
              >
                <motion.a
                  href="/CV Aisyah Putri Harmelia ipb.pdf"
                  download
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm text-white shadow-lg transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
                    boxShadow: "0 4px 20px rgba(59,130,246,0.35)",
                  }}
                >
                  <Download size={16} />
                  Download CV
                </motion.a>
                <motion.button
                  onClick={() => scrollTo("#projek")}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm transition-all duration-200"
                  style={{
                    background: "#ffffff",
                    border: "1.5px solid #bfdbfe",
                    color: "#2563eb",
                    boxShadow: "0 2px 10px rgba(59,130,246,0.1)",
                  }}
                >
                  Lihat Projek →
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="flex gap-8 mt-10 pt-8"
                style={{ borderTop: "1px solid #dbeafe" }}
              >
                {[
                  { num: "7+", label: "Projek Selesai" },
                  { num: "5×", label: "Penghargaan Nasional" },
                  { num: "3+", label: "Tahun Pengalaman" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div
                      className="text-2xl font-bold"
                      style={{
                        background: "linear-gradient(135deg, #2563eb, #60a5fa)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {stat.num}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: "#7ea8d4" }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Profile Photo Placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Rotating outer ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                  className="absolute rounded-full"
                  style={{
                    inset: "-18px",
                    border: "2px dashed #bfdbfe",
                    borderRadius: "50%",
                  }}
                >
                  {[0, 90, 180, 270].map((deg) => (
                    <div
                      key={deg}
                      className="absolute w-3 h-3 rounded-full"
                      style={{
                        background: "#3b82f6",
                        boxShadow: "0 0 8px rgba(59,130,246,0.5)",
                        top: "50%",
                        left: "50%",
                        transform: `rotate(${deg}deg) translateY(-${160 + 18}px) translate(-50%, -50%)`,
                      }}
                    />
                  ))}
                </motion.div>

                {/* Counter-rotating inner ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                  className="absolute rounded-full"
                  style={{
                    inset: "-6px",
                    background:
                      "conic-gradient(from 0deg, transparent 0%, rgba(59,130,246,0.5) 30%, transparent 60%, rgba(147,197,253,0.4) 90%, transparent 100%)",
                    borderRadius: "50%",
                    padding: "1.5px",
                  }}
                >
                  <div
                    className="w-full h-full rounded-full"
                    style={{ background: "#f0f6ff" }}
                  />
                </motion.div>

                {/* Main circle */}
                <div
                  className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full flex items-center justify-center overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(135deg, #dbeafe 0%, #eff6ff 60%, #e0eaff 100%)",
                    border: "3px solid #93c5fd",
                    boxShadow:
                      "0 8px 40px rgba(59,130,246,0.2), 0 0 0 8px rgba(219,234,254,0.5)",
                  }}
                >
                  {/* Foto Profil Asli */}
                  <img
                    src="/profil.jpeg"
                    alt="Foto Profil Aisyah"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback sementara jika foto belum ditambahkan
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling!.classList.remove('hidden');
                    }}
                  />
                  {/* Fallback Placeholder (tampil jika foto tidak ditemukan) */}
                  <div className="text-center hidden">
                    <div
                      className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center"
                      style={{
                        background: "rgba(59,130,246,0.1)",
                        border: "2px dashed #93c5fd",
                      }}
                    >
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#93c5fd" strokeWidth="1.5">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <p className="text-xs font-mono" style={{ color: "#93c5fd" }}>
                      Siapkan profil.jpg
                    </p>
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-4 top-8 px-3 py-2 rounded-xl text-xs font-bold shadow-lg"
                  style={{
                    background: "#ffffff",
                    border: "1.5px solid #bfdbfe",
                    color: "#2563eb",
                  }}
                >
                  <Wifi size={12} className="inline mr-1.5 text-blue-400" />
                  IoT Dev
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -left-4 bottom-10 px-3 py-2 rounded-xl text-xs font-bold shadow-lg"
                  style={{
                    background: "#ffffff",
                    border: "1.5px solid #c7d2fe",
                    color: "#4338ca",
                  }}
                >
                  <Code2 size={12} className="inline mr-1.5 text-indigo-400" />
                  Full-Stack
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 flex items-start justify-center pt-1.5"
            style={{ borderColor: "#93c5fd" }}
          >
            <div className="w-1 h-2 rounded-full" style={{ background: "#3b82f6" }} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── TECH STACK ─────────────────────────────────────────────── */}
      <section id="techstack" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <FadeUp className="text-center mb-16">
            <p className="text-xs font-mono font-bold uppercase tracking-widest mb-3" style={{ color: "#3b82f6" }}>
              Keahlian Teknis
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: "#1e2d5a" }}>
              Penguasaan Bahasa & Teknologi
            </h2>
            <p className="mt-3 text-sm max-w-xl mx-auto" style={{ color: "#5b7bb5" }}>
              Stack teknologi yang saya kuasai untuk membangun solusi digital end-to-end
            </p>
          </FadeUp>

          <div
            className="flex gap-4 overflow-x-auto pb-6 pt-2 px-2 snap-x"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {techStack.map((tech, i) => (
              <FadeUp key={tech.name} delay={i * 0.06} className="shrink-0 w-32 sm:w-36 snap-center">
                <motion.div
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="flex flex-col items-center gap-3 p-4 rounded-2xl cursor-default transition-all duration-200 hover:shadow-lg"
                  style={{
                    background: "rgba(255,255,255,0.8)",
                    border: "1px solid rgba(191,219,254,0.6)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: tech.bg, color: tech.color }}
                  >
                    {tech.icon}
                  </div>
                  <span className="text-xs text-center font-semibold leading-tight" style={{ color: "#4a5f8a" }}>
                    {tech.name}
                  </span>
                </motion.div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.6} className="mt-4 flex items-center justify-center gap-2 text-sm opacity-70">
            <ChevronLeft size={16} className="animate-pulse text-blue-400" />
            <span className="font-medium text-blue-500">Geser untuk melihat lebih banyak</span>
            <ChevronRight size={16} className="animate-pulse text-blue-400" />
          </FadeUp>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10" style={{ height: "1px", background: "linear-gradient(90deg, transparent, #bfdbfe, transparent)" }} />

      {/* ── PROJECTS ───────────────────────────────────────────────── */}
      <section id="projek" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <FadeUp className="text-center mb-16">
            <p className="text-xs font-mono font-bold uppercase tracking-widest mb-3" style={{ color: "#3b82f6" }}>
              Portfolio
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: "#1e2d5a" }}>
              Daftar Projek
            </h2>
            <p className="mt-3 text-sm max-w-xl mx-auto" style={{ color: "#5b7bb5" }}>
              Diurutkan dari yang terbaru — perjalanan membangun teknologi dari 2021 hingga kini
            </p>
          </FadeUp>

          <div className="flex flex-col gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER / KONTAK ────────────────────────────────────────── */}
      <footer
        id="kontak"
        className="relative py-16"
        style={{
          background: "linear-gradient(0deg, rgba(219,234,254,0.5) 0%, transparent 100%)",
          borderTop: "1px solid rgba(147,197,253,0.3)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <FadeUp className="text-center">
            <p className="text-xs font-mono font-bold uppercase tracking-widest mb-4" style={{ color: "#3b82f6" }}>
              Kontak
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold mb-3" style={{ color: "#1e2d5a" }}>
              Mari Berkolaborasi
            </h2>
            <p className="text-sm max-w-md mx-auto mb-10" style={{ color: "#5b7bb5" }}>
              Terbuka untuk peluang kerja sama, proyek kampus, maupun diskusi teknologi.
            </p>

            <div className="flex justify-center gap-4 mb-12">
              {[
                { icon: <Linkedin size={19} />, label: "LinkedIn", href: "https://www.linkedin.com/in/aisyah-putri-harmelia-4b9018257/", color: "#0a66c2" },
                { icon: <Github size={19} />, label: "GitHub", href: "https://github.com/aisyahphrr", color: "#334155" },
                { icon: <Mail size={19} />, label: "Email", href: "mailto:aisyahputriharmelia@gmail.com", color: "#2563eb" },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -4, scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
                  style={{
                    background: "#ffffff",
                    border: "1.5px solid #dbeafe",
                    color: "#1e2d5a",
                  }}
                >
                  <span style={{ color: s.color }}>{s.icon}</span>
                  {s.label}
                </motion.a>
              ))}
            </div>

            <div
              className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
              style={{ borderTop: "1px solid #dbeafe" }}
            >
              <span
                className="text-lg font-bold"
                style={{
                  background: "linear-gradient(135deg, #2563eb, #60a5fa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Aisyah Putri Harmelia
              </span>
              <p className="text-xs" style={{ color: "#93c5fd" }}>
                © 2026 · Mahasiswa TRK IPB University
              </p>
            </div>
          </FadeUp>
        </div>
      </footer>
    </div>
  );
}
