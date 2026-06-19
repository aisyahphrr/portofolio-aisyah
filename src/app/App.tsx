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
  X,
  ZoomIn,
  MessageCircle,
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
    award: "Juara 3 Web Development (Nasional) – Multimedia In Action (MIA) oleh UPNVJ",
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
    award: "Juara 3 Web Development (Nasional) – Technology Innovative Challenge 8.0 oleh UNEJ",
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

function PhotoSlider({ count, title, images, isApp, onImageClick }: { count: number; title: string; images?: string[]; isApp?: boolean; onImageClick?: (url: string) => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({ left: dir === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollLeft = scrollRef.current.scrollLeft;
    const containerCenter = scrollLeft + scrollRef.current.clientWidth / 2;
    const children = scrollRef.current.children;
    let closestIndex = 0;
    let minDistance = Infinity;

    for (let i = 0; i < children.length; i++) {
      const child = children[i] as HTMLElement;
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const distance = Math.abs(containerCenter - childCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = i;
      }
    }
    setCurrent(closestIndex);
  };

  return (
    <div className="relative w-full group">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-3 overflow-x-auto pb-4 snap-x scroll-smooth"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {Array.from({ length: count }).map((_, i) => {
          const isTimManagement = images && images[i] && images[i].includes('Tim Management');
          const aspectClass = isTimManagement ? 'aspect-video' : (isApp ? 'aspect-[9/16]' : 'aspect-video');
          return (
            <div
              key={i}
              className={`flex-shrink-0 w-[85%] sm:w-[45%] lg:w-[31%] ${aspectClass} snap-center rounded-xl flex items-center justify-center overflow-hidden relative bg-slate-100 border border-slate-200`}
            >
              {images && images[i] ? (
                <div
                  className="relative w-full h-full group/img cursor-pointer overflow-hidden"
                  onClick={() => onImageClick?.(images[i])}
                >
                  <img src={images[i]} alt={`${title} screenshot ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105" />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-white text-xs font-medium px-3 py-1.5 bg-slate-900/80 rounded-full flex items-center gap-1.5 backdrop-blur-sm shadow-lg transform translate-y-2 group-hover/img:translate-y-0 transition-all duration-300">
                      <ZoomIn size={14} /> Klik untuk perbesar
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-400">
                  <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                    <Globe size={18} className="text-slate-400" />
                  </div>
                  <span className="text-xs font-medium text-slate-500 text-center px-2">
                    {title} #{i + 1}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="absolute top-1/2 -translate-y-1/2 -left-3 -right-3 justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex">
          <button
            onClick={() => scroll("left")}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white border border-slate-200 shadow-md text-slate-600 hover:text-slate-900 pointer-events-auto hover:scale-110 transition-all"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white border border-slate-200 shadow-md text-slate-600 hover:text-slate-900 pointer-events-auto hover:scale-110 transition-all"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {count > 1 && (
        <div className="flex justify-center items-center gap-1.5 mt-2 mb-4">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (scrollRef.current) {
                  const child = scrollRef.current.children[i] as HTMLElement;
                  if (child) {
                    scrollRef.current.scrollTo({ left: child.offsetLeft - (scrollRef.current.clientWidth - child.clientWidth) / 2, behavior: "smooth" });
                  }
                }
              }}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? "20px" : "6px",
                height: "6px",
                backgroundColor: i === current ? "#3b82f6" : "#cbd5e1"
              }}
            />
          ))}
        </div>
      )}

      <div className="flex items-center justify-center mt-1">
        <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-full">
          <ZoomIn size={12} /> Geser & klik gambar untuk ukuran penuh
        </span>
      </div>
    </div>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────

function ProjectCard({
  project,
  index,
  onImageClick,
}: {
  project: (typeof projects)[0];
  index: number;
  onImageClick?: (url: string) => void;
}) {
  const { ref, inView } = useSectionInView(0.08);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-slate-300"
    >
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium bg-slate-100 text-slate-600 border border-slate-200">
                <Calendar size={12} />
                {project.year}
              </span>
              {project.award && (
                <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium bg-amber-50 text-amber-700 border border-amber-200">
                  <Trophy size={12} />
                  Penghargaan
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold mb-1.5 text-slate-900 tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-slate-500">
              {project.role}
              {project.company && (
                <span className="text-slate-400"> · {project.company}</span>
              )}
            </p>
          </div>

          {project.links && (
            <div className="flex flex-wrap gap-2 shrink-0 mt-2 sm:mt-0">
              {(project.links as any).github && (
                <a
                  href={(project.links as any).github}
                  className="flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg font-semibold transition-all duration-200 bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                >
                  <Github size={14} /> GitHub
                </a>
              )}
              {(project.links as any).web && (
                <a
                  href={(project.links as any).web}
                  className="flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg font-semibold transition-all duration-200 bg-blue-600 text-white shadow-sm hover:bg-blue-700 hover:shadow"
                >
                  <ExternalLink size={14} /> Kunjungi Web
                </a>
              )}
            </div>
          )}
        </div>

        {/* Award banner */}
        {project.award && (
          <div className="mb-6 px-4 py-3 rounded-xl text-sm font-medium flex items-start gap-2.5 bg-amber-50 border border-amber-100 text-amber-800">
            <Trophy size={16} className="mt-0.5 shrink-0 text-amber-500" />
            {project.award}
          </div>
        )}

        {/* Description */}
        <p className="text-slate-600 leading-relaxed mb-6 text-sm sm:text-base">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1.5 rounded-lg font-medium bg-slate-50 border border-slate-200 text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Photo Slider */}
        <div className="p-5 rounded-xl bg-slate-50/50 border border-slate-100">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-4 bg-blue-500 rounded-full"></div>
            <p className="text-xs font-bold text-slate-700 uppercase tracking-widest">
              Screenshot & Preview
            </p>
          </div>
          <PhotoSlider count={project.photoCount} title={project.title} images={(project as any).images} isApp={(project as any).isApp} onImageClick={onImageClick} />
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const techScrollRef = useRef<HTMLDivElement>(null);

  const scrollTech = (dir: "left" | "right") => {
    if (techScrollRef.current) {
      const scrollAmount = 300;
      techScrollRef.current.scrollBy({ left: dir === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };
    if (selectedImage) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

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
                    style={{
                      objectPosition: "100% 35%",
                      transform: "scale(2.3) translate(-12px, -15px)",
                    }}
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

          <div className="relative group">
            <button
              onClick={() => scrollTech("left")}
              className="absolute -left-2 sm:-left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center bg-white border border-blue-200 text-blue-500 shadow-lg opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-blue-50"
              title="Geser Kiri"
            >
              <ChevronLeft size={20} />
            </button>

            <div
              ref={techScrollRef}
              className="flex gap-4 overflow-x-auto pb-6 pt-2 px-2 snap-x scroll-smooth"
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

            <button
              onClick={() => scrollTech("right")}
              className="absolute -right-2 sm:-right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center bg-white border border-blue-200 text-blue-500 shadow-lg opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-blue-50"
              title="Geser Kanan"
            >
              <ChevronRight size={20} />
            </button>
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
              <ProjectCard key={project.title} project={project} index={i} onImageClick={setSelectedImage} />
            ))}
          </div>
        </div>
      </section>

      {/* ── IMAGE MODAL ────────────────────────────────────────────── */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 lg:top-8 lg:right-8 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            title="Tutup (Esc)"
          >
            <X size={24} />
          </button>
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            src={selectedImage}
            alt="Enlarged view"
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* ── FOOTER / KONTAK ────────────────────────────────────────── */}
      <footer id="kontak" className="relative py-16 bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <FadeUp className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest mb-4 text-slate-500">
              Kontak
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-slate-900 tracking-tight">
              Mari Berkolaborasi
            </h2>
            <p className="text-sm sm:text-base max-w-md mx-auto mb-10 text-slate-600">
              Terbuka untuk peluang kerja sama, proyek kampus, maupun diskusi teknologi.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-16">
              {[
                { icon: <Linkedin size={18} />, label: "LinkedIn", href: "https://www.linkedin.com/in/aisyah-putri-harmelia-4b9018257/", color: "#0ea5e9" },
                { icon: <Github size={18} />, label: "GitHub", href: "https://github.com/aisyahphrr", color: "#334155" },
                { icon: <MessageCircle size={18} />, label: "WhatsApp", href: "https://wa.me/6287805987309", color: "#22c55e" },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 hover:border-slate-300 w-full sm:w-auto"
                >
                  <span style={{ color: s.color }}>{s.icon}</span>
                  {s.label}
                </motion.a>
              ))}
            </div>

            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
              <span className="text-lg font-bold text-slate-800">
                Aisyah Putri Harmelia
              </span>
              <p className="text-sm font-medium text-slate-500">
                © 2026 · Mahasiswa TRK IPB University
              </p>
            </div>
          </FadeUp>
        </div>
      </footer>
    </div>
  );
}
