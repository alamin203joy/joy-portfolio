"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bot,
  Cpu,
  Code2,
  PenTool,
  Brain,
  Video,
  Trophy,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Github, Linkedin, Youtube, Instagram, Facebook } from "lucide-brands";
import { useEffect, useRef, useState } from "react";

/* ============ DATA ============ */

const stats = [
  { value: 4, suffix: "+", label: "Years in Robotics" },
  { value: 6, suffix: "+", label: "Projects Built" },
  { value: 40, suffix: "K+", label: "Community Reach" },
  { value: 10, suffix: "+", label: "Competitions" },
];

const techMarquee = [
  "Robotics", "Embedded Systems", "Arduino", "ESP32", "Python",
  "C++", "Fusion 360", "OnShape", "3D Printing", "IoT",
  "Computer Vision", "Machine Learning", "Servo Control",
  "Sensor Fusion", "Git", "Next.js",
];

const skills = [
  {
    icon: Bot,
    title: "Robotics",
    items: ["Kinematics", "Gait Design", "Actuator Control", "Sensor Fusion"],
  },
  {
    icon: Cpu,
    title: "Embedded Systems",
    items: ["Arduino", "ESP32", "Embedded C", "Microcontrollers"],
  },
  {
    icon: Code2,
    title: "Software",
    items: ["Python", "C++", "Next.js", "Git & GitHub"],
  },
  {
    icon: PenTool,
    title: "Design & CAD",
    items: ["Fusion 360", "OnShape", "3D Printing", "PCB Basics"],
  },
  {
    icon: Brain,
    title: "AI & Vision",
    items: ["Computer Vision", "Machine Learning", "Sensor Data Analysis", "Automation"],
  },
  {
    icon: Video,
    title: "Content & Community",
    items: ["Video Editing", "Social Media", "Community Building", "Public Speaking"],
  },
];

const projects = [
  {
    title: "Bipedal Robot",
    tag: "Robotics / Control Systems",
    description:
      "A two-legged walking robot built with servo-driven joints, an embedded controller, and a custom gait algorithm that maintains balance and performs stable forward motion.",
    tech: ["Embedded C", "Servo Control", "IMU", "Gait Algorithm"],
  },
  {
    title: "Medicine Dispenser",
    tag: "Automation / Health Tech",
    description:
      "A smart automated dispenser that releases medication at scheduled times, reducing missed doses for elderly and chronic-care patients.",
    tech: ["Arduino", "RTC Module", "Sensors", "C++"],
  },
  {
    title: "Smart Pet Feeder",
    tag: "IoT / Embedded Systems",
    description:
      "An IoT-based feeding system that dispenses food at set intervals and can be controlled remotely, ensuring pets are fed even when owners are away.",
    tech: ["ESP32", "IoT", "Motor Control", "Mobile Integration"],
  },
  {
    title: "Dual-Axis Solar Tracker",
    tag: "Renewable Energy / Automation",
    description:
      "An automated solar tracking system that follows the sun on two axes to maximize energy capture and improve panel efficiency.",
    tech: ["LDR Sensors", "Servo Motors", "Arduino", "Solar Energy"],
  },
  {
    title: "Electric Voting System",
    tag: "Embedded / Security",
    description:
      "A microcontroller-based electronic voting machine with secure input, vote counting, and result display for fast and transparent elections.",
    tech: ["Microcontroller", "C++", "LCD Display", "Keypad"],
  },
  {
    title: "ESP32 + OLED Games",
    tag: "Embedded / Creative",
    description:
      "A collection of retro-style mini games developed on ESP32 with OLED display and physical controls, demonstrating embedded creativity and UX on constrained hardware.",
    tech: ["ESP32", "OLED", "C++", "Game Logic"],
  },
];

const experience = [
  {
    role: "Robotics Intern",
    org: "Octobrain",
    period: "2025 – Present",
    desc: "Hands-on exposure to professional robotics and embedded development in an industry environment.",
  },
  {
    role: "Founder & Content Creator",
    org: "Robo Dreamer",
    period: "2022 – Present",
    desc: "Built a robotics education community with 33K+ Facebook followers, 5K+ on Instagram, 1K+ YouTube subscribers, and growing TikTok presence.",
  },
  {
    role: "Cadet",
    org: "Bangladesh National Cadet Corps (BNCC)",
    period: "2020 – 2022",
    desc: "Trained in discipline, teamwork, and leadership through structured cadet programs.",
  },
  {
    role: "Volunteer",
    org: "Bangladesh Red Crescent Society",
    period: "2018 – 2019",
    desc: "Won 2nd place in a Dhaka-level Red Crescent competition while in Class 7, building early teamwork and service experience.",
  },
];

const socials = [
  { icon: Github, href: "https://github.com/alamin203joy", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/al-amin-hossain-joy-696aa9425", label: "LinkedIn" },
  { icon: Youtube, href: "https://www.youtube.com/@robo_dreamer", label: "YouTube" },
  { icon: Instagram, href: "https://www.instagram.com/robo_dreamer_bd/", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/robodreamerBD", label: "Facebook" },
];

/* ============ COUNTER ============ */

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setStarted(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ============ CUSTOM CURSOR ============ */

function RoboticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // only on devices with fine pointer (desktop)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[role='button']")
      ) {
        ring.classList.add("is-hovering");
        dot.classList.add("is-hovering");
      } else {
        ring.classList.remove("is-hovering");
        dot.classList.remove("is-hovering");
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}

/* ============ SCROLL REVEAL WRAPPER ============ */

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.classList.add("is-visible");
            }, delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

/* ============ PAGE ============ */

export default function Home() {
  return (
    <main className="relative">
      <RoboticCursor />

      {/* NAV */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-mono text-sm tracking-widest text-accent">AL-AMIN_</span>
          <div className="hidden md:flex gap-8 text-xs tracking-widest text-muted uppercase">
            <a href="#about" className="hover:text-accent transition">About</a>
            <a href="#skills" className="hover:text-accent transition">Skills</a>
            <a href="#projects" className="hover:text-accent transition">Projects</a>
            <a href="#experience" className="hover:text-accent transition">Experience</a>
            <a href="#contact" className="hover:text-accent transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center grid-bg pt-16">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-title mb-5">// Robotics Engineer & Innovator</p>
            <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
              BUILDING
              <br />
              <span className="text-accent glow">MACHINES</span>
              <br />
              THAT MATTER_
            </h1>
            <p className="mt-8 text-muted max-w-md leading-relaxed">
              I&apos;m Al-Amin — a Robotics Engineer and EEE student designing
              intelligent systems that solve real-world problems, from bipedal
              locomotion to automated healthcare and IoT devices.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="bg-accent text-black px-6 py-3 rounded-full text-sm font-semibold hover:brightness-110 transition"
              >
                View Projects →
              </a>
              <a
                href="https://wa.me/8801602087148"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border px-6 py-3 rounded-full text-sm hover:border-accent hover:text-accent transition flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border border-accent/40 shadow-[0_0_60px_rgba(163,230,53,0.15)]">
              <Image src="/profile.jpg" alt="Al-Amin" fill className="object-cover" priority />
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 border-y border-border bg-card/40">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl md:text-5xl font-bold text-accent">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <p className="text-xs mt-2 tracking-widest uppercase text-muted font-mono">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <section className="py-6 border-b border-border overflow-hidden">
        <div className="marquee-track gap-10 text-sm font-mono text-muted whitespace-nowrap">
          {[...techMarquee, ...techMarquee].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t} <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-28">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          <p className="section-title">01 / About</p>
          <Reveal className="md:col-span-2 space-y-6 text-muted leading-relaxed">
            <p className="text-foreground text-2xl md:text-3xl leading-snug">
              I turn ideas into working hardware — and working hardware into
              products people can actually use.
            </p>
            <p>
              Currently pursuing Electrical &amp; Electronic Engineering at North
              South University, I focus on robotics, embedded systems, and
              automation. With almost 4 years of hands-on robotics experience,
              my work spans bipedal locomotion, healthcare automation, IoT
              devices, and creative embedded builds.
            </p>
            <p>
              I&apos;m also the founder of <span className="text-accent">Robo Dreamer</span>,
              a robotics education community with over 40K followers across platforms,
              inspiring young builders across Bangladesh to explore engineering hands-on.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-4 text-sm">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-accent" /> Dhaka, Bangladesh
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent" /> al.amin26@northsouth.edu
              </div>
              <a
                href="https://wa.me/8801602087148"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-accent transition"
              >
                <Phone className="w-4 h-4 text-accent" /> 01602087148
              </a>
              <div className="flex items-center gap-3">
                <Trophy className="w-4 h-4 text-accent" /> Available for Internships &amp; Collabs
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <p className="section-title mb-12">02 / Skills &amp; Tools</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((s, idx) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={idx * 80}>
                  <div className="bg-card border border-border rounded-xl p-6 hover:border-accent/60 transition group h-full">
                    <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="font-mono text-sm text-accent mb-3">{s.title}</h3>
                    <ul className="space-y-2 text-sm text-muted">
                      {s.items.map((i) => (
                        <li key={i}>— {i}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <p className="section-title mb-12">03 / Selected Work</p>
          <div className="space-y-4">
            {projects.map((p, idx) => (
              <Reveal key={p.title} delay={idx * 60}>
                <div className="group bg-card border border-border rounded-2xl p-8 md:p-10 hover:border-accent/60 transition">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <span className="font-mono text-accent text-sm">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-2xl md:text-3xl font-semibold group-hover:text-accent transition">
                          {p.title}
                        </h3>
                        <ArrowUpRight className="w-6 h-6 text-muted group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
                      </div>
                      <p className="font-mono text-xs text-muted mt-1 tracking-wider uppercase">
                        {p.tag}
                      </p>
                      <p className="mt-4 text-muted leading-relaxed max-w-2xl">
                        {p.description}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <span
                            key={t}
                            className="text-xs font-mono border border-border px-3 py-1 rounded-full text-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <p className="section-title mb-12">04 / Experience</p>
          <div className="space-y-10">
            {experience.map((e, idx) => (
              <Reveal key={e.role + e.org} delay={idx * 80}>
                <div className="timeline-item">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h3 className="text-xl font-semibold">{e.role}</h3>
                    <span className="font-mono text-xs text-muted">{e.period}</span>
                  </div>
                  <p className="text-accent text-sm mt-1">{e.org}</p>
                  <p className="text-muted text-sm mt-3 max-w-2xl leading-relaxed">{e.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <p className="section-title mb-12">05 / Education</p>
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-border rounded-2xl p-8 bg-card">
              <div>
                <h3 className="text-xl font-semibold">North South University</h3>
                <p className="text-muted text-sm mt-1">
                  BSc in Electrical &amp; Electronic Engineering (EEE)
                </p>
              </div>
              <div className="sm:text-right">
                <p className="font-mono text-xs text-muted">2022 – Present</p>
                <p className="text-xs text-accent mt-1">In Progress</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="section-title mb-6">06 / Contact</p>
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              LET&apos;S BUILD
              <br />
              <span className="text-accent glow">SOMETHING REAL_</span>
            </h2>
            <p className="text-muted mt-6 max-w-lg mx-auto">
              Open to collaborations, robotics projects, internships, and
              opportunities to build technology that matters.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:al.amin26@northsouth.edu"
                className="bg-accent text-black px-6 py-3 rounded-full font-semibold hover:brightness-110 transition text-sm"
              >
                al.amin26@northsouth.edu
              </a>
              <a
                href="https://wa.me/8801602087148"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-accent text-accent px-6 py-3 rounded-full font-semibold hover:bg-accent hover:text-black transition text-sm flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp: 01602087148
              </a>
            </div>

            <div className="flex justify-center gap-4 mt-10">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent transition"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted font-mono">
        © {new Date().getFullYear()} AL-AMIN — ROBOTICS ENGINEER
      </footer>
    </main>
  );
}