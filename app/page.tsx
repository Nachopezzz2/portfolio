"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  AnimatePresence,
} from "framer-motion";
import Image from "next/image";

// ─── Data ──────────────────────────────────────────────────────────────────────

const projects = [
  {
    id: 1,
    name: "Mundo Manía",
    description:
      "E-commerce para comercio familiar en Carmelo, Uruguay. Catálogo de productos, múltiples categorías y contacto directo por WhatsApp.",
    tags: ["Next.js", "Tailwind", "Framer Motion"],
    url: "https://mundo-mania.vercel.app",
    github: "https://github.com/Nachopezzzzz2/mundo-mania",
    image: "/mundo-mania.png",
    accent: "#1a4bc4",
  },
  {
    id: 2,
    name: "Acevedo's Barber",
    description:
      "Landing page para barbería con identidad visual fuerte, galería de trabajos y sistema de reservas.",
    tags: ["Next.js", "Tailwind"],
    url: "https://barberia-eight-liart.vercel.app",
    github: "https://github.com/Nachopezzzzz2/barberia",
    image: "/barberia.png",
    accent: "#c9a84c",
  },
  {
    id: 3,
    name: "Rental Dress",
    description:
      "Plataforma elegante de alquiler de vestidos, trajes y accesorios para momentos especiales.",
    tags: ["Next.js", "Tailwind"],
    url: "https://rentaldress.vercel.app",
    github: "https://github.com/Nachopezzzzz2/rentaldress",
    image: "/rentaldress.png",
    accent: "#a89880",
  },
  {
    id: 4,
    name: "Landing Clínica",
    description:
      "Sitio web para clínica dental con reserva online, presentación de servicios y presencia digital profesional.",
    tags: ["Next.js", "Tailwind"],
    url: "https://landing-clinica-five.vercel.app",
    github: "https://github.com/Nachopezzzzz2/landing-clinica",
    image: "/clinica.png",
    accent: "#4a4a4a",
  },
  {
    id: 5,
    name: "Wandr",
    description:
      "Planificador de viajes con IA. Respondés unas preguntas y armamos tu itinerario completo, listo para viajar.",
    tags: ["Next.js", "AI", "Tailwind"],
    url: "https://wandr-rust.vercel.app",
    github: "https://github.com/Nachopezzzzz2/wandr",
    image: "/wandr.png",
    accent: "#8a7a5a",
  },
];

// ─── Custom Cursor ──────────────────────────────────────────────────────────────

function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);

    const handleEnter = () => setHovered(true);
    const handleLeave = () => setHovered(false);
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full bg-white mix-blend-difference"
        animate={{
          x: pos.x - (hovered ? 24 : 6),
          y: pos.y - (hovered ? 24 : 6),
          width: hovered ? 48 : 12,
          height: hovered ? 48 : 12,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28, mass: 0.5 }}
      />
    </>
  );
}

// ─── Scroll Skew Hook ───────────────────────────────────────────────────────────

function useScrollSkew() {
  const [rawSkew, setRawSkew] = useState(0);
  const skewSpring = useSpring(rawSkew, {
    stiffness: 200,
    damping: 30,
    mass: 0.6,
  });

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const velocity = window.scrollY - lastY;
      lastY = window.scrollY;
      setRawSkew(velocity * -0.025);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return skewSpring;
}

// ─── Reveal on scroll ──────────────────────────────────────────────────────────

function RevealBlock({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Project Card ───────────────────────────────────────────────────────────────

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const isEven = index % 2 === 0;

  return (
    <RevealBlock delay={0.1}>
      <div
        ref={ref}
        className="group relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center py-16 md:py-24 border-t border-white/10"
      >
        {/* Image */}
        <div
          className={`relative overflow-hidden rounded-xl aspect-[16/10] bg-white/5 ${
            isEven ? "md:order-1" : "md:order-2"
          }`}
        >
          <motion.div
            className="w-full h-[116%] -top-[8%] absolute"
            style={{ y: imageY }}
          >
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
          {/* Overlay tint on hover */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
            style={{ background: project.accent }}
          />
        </div>

        {/* Info */}
        <div
          className={`flex flex-col gap-5 ${
            isEven ? "md:order-2" : "md:order-1"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-xs tracking-widest text-white/30 uppercase font-mono">
              0{index + 1}
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <h3 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
            {project.name}
          </h3>

          <p className="text-white/50 text-sm leading-relaxed max-w-xs">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full border border-white/15 text-white/40 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-5 pt-2">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-white/80 hover:text-white transition-colors flex items-center gap-2 group/link"
            >
              <span>Live</span>
              <span className="translate-x-0 group-hover/link:translate-x-1 transition-transform">
                ↗
              </span>
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-white/40 hover:text-white/80 transition-colors flex items-center gap-2 group/link"
            >
              <span>GitHub</span>
              <span className="translate-x-0 group-hover/link:translate-x-1 transition-transform">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </RevealBlock>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────────

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between px-6 md:px-16 py-12">
      {/* Top bar */}
      <motion.div
        className="flex justify-between items-center text-xs tracking-widest text-white/30 uppercase font-mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 1 }}
      >
        <span>Ignacio Pezzutti</span>
        <span>Montevideo, Uruguay</span>
      </motion.div>

      {/* Center content */}
      <div className="flex flex-col gap-6">
        <motion.div
          className="overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <motion.h1
            className="text-[12vw] md:text-[10vw] font-semibold tracking-tighter leading-none"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Ignacio
          </motion.h1>
        </motion.div>

        <motion.div
          className="overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <motion.h1
            className="text-[12vw] md:text-[10vw] font-semibold tracking-tighter leading-none text-white/25"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.55, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Pezzutti
          </motion.h1>
        </motion.div>

        <motion.div
          className="flex items-center gap-4 pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="h-px w-12 bg-white/20" />
          <span className="text-sm text-white/40 tracking-wide">
            Frontend Developer · Systems Engineering @ ORT
          </span>
        </motion.div>
      </div>

      {/* Right side nav */}
      <motion.nav
        className="hidden md:flex flex-col gap-5 absolute right-16 top-1/2 -translate-y-1/2"
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: 0.8 }}
      >
        {navLinks.map(({ label, href }, i) => (
          <a
            key={label}
            href={href}
            className="group flex items-center gap-3 text-xs tracking-widest text-white/25 uppercase font-mono hover:text-white/70 transition-colors duration-300"
          >
            <span className="block h-px w-4 bg-white/15 group-hover:w-7 group-hover:bg-white/50 transition-all duration-300" />
            {label}
          </a>
        ))}
      </motion.nav>

      {/* Bottom bar */}
      <motion.div
        className="flex justify-between items-end"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <div className="flex gap-6 text-xs tracking-widest text-white/30 uppercase font-mono">
          <a
            href="https://github.com/Nachopezzzzz2"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/70 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/ignaciopezzutti"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/70 transition-colors"
          >
            LinkedIn
          </a>
        </div>

        <motion.div
          className="flex flex-col items-center gap-2 text-white/20"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <span className="text-xs tracking-widest font-mono">scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── About ──────────────────────────────────────────────────────────────────────

function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" ref={ref} className="px-6 md:px-16 py-24 md:py-40">
      <RevealBlock>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-white/5 max-w-sm">
            <motion.div
              className="absolute w-full h-[120%] -top-[10%]"
              style={{ y: photoY }}
            >
              <Image
                src="/me.png"
                alt="Ignacio Pezzutti"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </motion.div>
          </div>

          {/* Text */}
          <div className="flex flex-col gap-8">
            <span className="text-xs tracking-widest text-white/30 uppercase font-mono">
              About
            </span>

            <p className="text-2xl md:text-3xl font-medium leading-snug tracking-tight text-white/90">
              Frontend developer building real-world websites for small
              businesses.
            </p>

            <p className="text-white/40 text-sm leading-relaxed">
              I build clean, responsive, and conversion-focused interfaces from
              scratch — for barbershops, dental clinics, retail stores, fashion
              rentals, and more.
              <br />
              <br />
              Currently in my 3rd year of Systems Engineering at ORT Uruguay,
              and actively looking for remote opportunities.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "HTML",
                "CSS",
                "JavaScript",
                "TypeScript",
                "React",
                "Next.js",
                "Tailwind",
                "Framer Motion",
              ].map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-3 py-1 rounded-full border border-white/10 text-white/35 font-mono"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}

// ─── Projects Section ───────────────────────────────────────────────────────────

function Projects() {
  return (
    <section id="work" className="px-6 md:px-16 py-12">
      <RevealBlock>
        <div className="flex items-center gap-6 mb-4">
          <span className="text-xs tracking-widest text-white/30 uppercase font-mono">
            Work
          </span>
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-white/20 font-mono">
            {projects.length} projects
          </span>
        </div>
      </RevealBlock>

      <div className="flex flex-col">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

// ─── Contact ────────────────────────────────────────────────────────────────────

function Contact() {
  return (
    <section id="contact" className="px-6 md:px-16 py-32 md:py-48 border-t border-white/10">
      <RevealBlock>
        <div className="max-w-2xl">
          <span className="text-xs tracking-widest text-white/30 uppercase font-mono block mb-8">
            Contact
          </span>

          <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter leading-none mb-16">
            Let&apos;s build
            <br />
            <span className="text-white/25">something.</span>
          </h2>

          {/* Contact info */}
          <div className="flex flex-col gap-6 mb-14">
            <a
              href="https://wa.me/59892980260"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline gap-4 w-fit"
            >
              <span className="text-xs tracking-widest text-white/25 uppercase font-mono w-16">Phone</span>
              <span className="text-lg md:text-xl font-light tracking-tight text-white/70 group-hover:text-white transition-colors duration-300 border-b border-transparent group-hover:border-white/30 pb-0.5">
                +598 92 980 260
              </span>
            </a>
            <a
              href="mailto:nachopezzz2@gmail.com"
              className="group flex items-baseline gap-4 w-fit"
            >
              <span className="text-xs tracking-widest text-white/25 uppercase font-mono w-16">Email</span>
              <span className="text-lg md:text-xl font-light tracking-tight text-white/70 group-hover:text-white transition-colors duration-300 border-b border-transparent group-hover:border-white/30 pb-0.5">
                nachopezzz2@gmail.com
              </span>
            </a>
          </div>

          {/* Social links */}
          <div className="flex gap-8">
            {[
              { label: "GitHub", href: "https://github.com/Nachopezzzzz2" },
              { label: "LinkedIn", href: "https://linkedin.com/in/ignaciopezzutti" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-xs tracking-widest text-white/25 uppercase font-mono hover:text-white/60 transition-colors duration-300"
              >
                <span className="block h-px w-4 bg-white/15 group-hover:w-6 group-hover:bg-white/40 transition-all duration-300" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </RevealBlock>

      <RevealBlock delay={0.2}>
        <div className="mt-24 flex justify-between items-center text-xs text-white/15 font-mono">
          <span>Ignacio Pezzutti © 2025</span>
          <span>Built with Next.js</span>
        </div>
      </RevealBlock>
    </section>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────────

export default function Home() {
  const skewY = useScrollSkew();

  return (
    <>
      <Cursor />
      <motion.div style={{ skewY }}>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </motion.div>
    </>
  );
}
