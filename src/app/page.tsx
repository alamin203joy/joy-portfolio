import Image from "next/image";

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
];

const skills = [
  { group: "Robotics", items: ["Kinematics", "Gait Design", "Sensor Fusion", "Actuator Control"] },
  { group: "Embedded Systems", items: ["Arduino", "ESP32", "Embedded C", "Microcontrollers"] },
  { group: "Software", items: ["Python", "C++", "Next.js", "Git & GitHub"] },
  { group: "Design & AI", items: ["CAD (Fusion 360)", "3D Printing", "Machine Learning Basics", "Computer Vision"] },
];

const links = [
  { label: "GitHub", href: "https://github.com/alamin203joy" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/al-amin-hossain-joy-696aa9425" },
  { label: "YouTube", href: "https://www.youtube.com/@robo_dreamer" },
  { label: "Instagram", href: "https://www.instagram.com/robo_dreamer_bd/" },
  { label: "Facebook", href: "https://www.facebook.com/robodreamerBD" },
  { label: "TikTok", href: "https://www.tiktok.com/@robo.dreamer.bd" },
];

export default function Home() {
  return (
    <main className="relative">
      {/* ===== NAV ===== */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-mono text-sm tracking-widest text-accent">AL-AMIN_</span>
          <div className="hidden md:flex gap-8 text-xs tracking-widest text-muted uppercase">
            <a href="#about" className="hover:text-accent transition">About</a>
            <a href="#skills" className="hover:text-accent transition">Skills</a>
            <a href="#projects" className="hover:text-accent transition">Projects</a>
            <a href="#contact" className="hover:text-accent transition">Contact</a>
          </div>
          <a
            href="/resume.pdf"
            className="text-xs border border-accent text-accent px-4 py-2 rounded-full hover:bg-accent hover:text-black transition"
          >
            Resume
          </a>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center grid-bg pt-16">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="fade-up">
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
                href="mailto:al.amin26@northsouth.edu"
                className="border border-border px-6 py-3 rounded-full text-sm hover:border-accent hover:text-accent transition"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end fade-up">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border border-accent/40 shadow-[0_0_60px_rgba(163,230,53,0.15)]">
              {/* profile photo */}
              <Image
                src="/profile.jpg"
                alt="Al-Amin"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          <p className="section-title">01 / About</p>
          <div className="md:col-span-2 space-y-6 text-muted leading-relaxed">
            <p className="text-foreground text-2xl md:text-3xl leading-snug">
              I turn ideas into working hardware — and working hardware into
              products people can actually use.
            </p>
            <p>
              Currently pursuing Electrical &amp; Electronic Engineering at North
              South University, I focus on robotics, embedded systems, and
              automation. My work spans bipedal locomotion, healthcare
              automation, and IoT devices, with a strong emphasis on solving
              practical problems rather than building demos.
            </p>
            <p>
              Through <span className="text-accent">Robo Dreamer</span>, I also
              share robotics content and inspire young builders across
              Bangladesh to explore engineering hands-on.
            </p>
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <p className="section-title mb-12">02 / Skills</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((s) => (
              <div
                key={s.group}
                className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 transition"
              >
                <h3 className="font-mono text-sm text-accent mb-4">{s.group}</h3>
                <ul className="space-y-2 text-sm text-muted">
                  {s.items.map((i) => (
                    <li key={i}>— {i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <p className="section-title mb-12">03 / Selected Projects</p>
          <div className="space-y-6">
            {projects.map((p, idx) => (
              <div
                key={p.title}
                className="group bg-card border border-border rounded-2xl p-8 md:p-10 hover:border-accent/60 transition"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <span className="font-mono text-accent text-sm">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-semibold group-hover:text-accent transition">
                      {p.title}
                    </h3>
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
            ))}
          </div>
        </div>
      </section>

      {/* ===== ACHIEVEMENTS ===== */}
      <section className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <p className="section-title mb-12">04 / Achievements</p>
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10 flex items-start gap-6">
            <span className="text-3xl">🏆</span>
            <div>
              <h3 className="text-xl font-semibold">Top 50 — Bangladesh Innovation Fair</h3>
              <p className="text-muted mt-2">
                Recognized among the top 50 innovative projects nationwide for
                engineering work focused on real-world impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE + EDUCATION ===== */}
      <section className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <p className="section-title mb-8">05 / Experience</p>
            <div className="space-y-8">
              <div>
                <h3 className="font-semibold">Internship — Octobrain</h3>
                <p className="text-muted text-sm mt-1">
                  Hands-on exposure to robotics and embedded development in a
                  professional engineering environment.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Content Creator — Robo Dreamer</h3>
                <p className="text-muted text-sm mt-1">
                  Building a robotics community through educational videos,
                  projects, and outreach across Bangladesh.
                </p>
              </div>
            </div>
          </div>
          <div>
            <p className="section-title mb-8">06 / Education</p>
            <div>
              <h3 className="font-semibold">North South University</h3>
              <p className="text-muted text-sm mt-1">
                B.Sc. in Electrical &amp; Electronic Engineering (EEE)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="py-28 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="section-title mb-6">07 / Contact</p>
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            LET&apos;S BUILD
            <br />
            <span className="text-accent glow">SOMETHING REAL_</span>
          </h2>
          <p className="text-muted mt-6 max-w-lg mx-auto">
            Open to collaborations, robotics projects, internships, and
            opportunities to build technology that matters.
          </p>
          <a
            href="mailto:al.amin26@northsouth.edu"
            className="inline-block mt-8 bg-accent text-black px-8 py-4 rounded-full font-semibold hover:brightness-110 transition"
          >
            al.amin26@northsouth.edu
          </a>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-12 font-mono text-xs uppercase tracking-widest text-muted">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted font-mono">
        © {new Date().getFullYear()} AL-AMIN — ROBOTICS ENGINEER
      </footer>
    </main>
  );
}