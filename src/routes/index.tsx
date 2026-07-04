import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { lazy, useState } from "react";
import { Mail, Phone, Linkedin, Github, ArrowUpRight, MapPin } from "lucide-react";

import { TiltCard } from "@/components/TiltCard";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 120, damping: 16 } },
};

function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function SquishyButton({
  children,
  href,
  variant = "ink",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "ink" | "blue" | "coral" | "lime";
}) {
  const map = {
    ink: "bg-[color:var(--ink)] text-white",
    blue: "bg-[color:var(--blue)] text-white",
    coral: "bg-[color:var(--coral)] text-[color:var(--ink)]",
    lime: "bg-[color:var(--lime)] text-[color:var(--ink)]",
  };
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 12 }}
      className={`inline-flex items-center gap-2 rounded-full brutalist-border px-5 py-3 font-semibold ${map[variant]} brutalist-shadow`}
    >
      {children}
    </motion.a>
  );
}

function SkillTag({ label, color }: { label: string; color: string }) {
  return (
    <motion.span
      whileHover={{ rotate: [0, -6, 6, -4, 4, 0], scale: 1.08 }}
      transition={{ duration: 0.5 }}
      className="inline-block rounded-full brutalist-border px-4 py-2 font-semibold text-sm md:text-base text-[color:var(--ink)] cursor-default"
      style={{ backgroundColor: color }}
    >
      {label}
    </motion.span>
  );
}

const skillGroups: { title: string; color: string; items: string[] }[] = [
  {
    title: "Languages",
    color: "var(--blue)",
    items: ["Python", "Java", "C", "C++", "JavaScript"],
  },
  {
    title: "Web Frameworks",
    color: "var(--coral)",
    items: ["React.js", "Flask", "Django", "Node.js", "REST APIs"],
  },
  {
    title: "Databases",
    color: "var(--lime)",
    items: ["MySQL", "SQLite"],
  },
  {
    title: "Tools & DevOps",
    color: "var(--yellow)",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Kubernetes",
      "Postman",
      "VS Code",
      "PyCharm",
      "Nginx",
      "Gunicorn",
    ],
  },
  {
    title: "ML & Data Science",
    color: "var(--violet)",
    items: ["NumPy", "Pandas", "Scikit-learn", "OpenCV", "TensorFlow"],
  },
  {
    title: "Cloud",
    color: "var(--blue)",
    items: ["AWS (EC2)", "AWS (S3)"],
  },
];

// text color for skill pills depending on bg
const pillTextColors: Record<string, string> = {};

function Portfolio() {
  const [, setShowScene] = useState(false);
  return (
    <main className="min-h-screen bg-[color:var(--canvas)] text-[color:var(--ink)] overflow-x-hidden">
      {/* NAV */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(1200px,94%)]">
        <div className="flex h-[78px] items-center justify-between gap-4 rounded-[40px] bg-[color:var(--canvas)] px-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.25)] brutalist-border">
          <div className="flex items-center gap-3">
            <a href="#top" className="font-display text-2xl font-black tracking-tight">
              tvrpranay<span className="text-[color:var(--coral)]">.</span>
            </a>
          </div>

          <nav className="hidden items-center gap-2 md:flex">
            {[
              ["Work", "#experience"],
              ["Projects", "#projects"],
              ["Research", "#research"],
              ["Skills", "#skills"],
              ["Education", "#education"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-3 py-1.5 text-sm font-semibold text-[color:var(--ink)] hover:bg-[color:var(--lime)]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div>
            <a
              href="mailto:iampranay2@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] px-6 py-3 text-sm font-black text-white shadow-[0_10px_30px_-18px_rgba(0,0,0,0.35)]"
            >
              Say hi <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}

      <section className="relative px-4 md:px-10 pt-28 pb-16 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-7xl grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-8 md:gap-12 items-center">
          {/* Name only (no portrait/photo) */}
          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, type: "spring", stiffness: 120, damping: 14 }}
              className="mt-8 font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight text-balance"
            >
              Tangirala
              <br />
              Venkata
              <br />
              <span className="inline-block bg-[color:var(--lime)] brutalist-border px-3 py-1 -rotate-1">
                Raghavendra
              </span>{" "}
              Pranay
            </motion.h1>
          </div>

          {/* Right: 3D scene + headline */}
          <div className="relative">
            {/* Removed 3D scene (name + text only) */}
            <div className="relative rounded-3xl brutalist-border bg-[color:var(--violet)] overflow-hidden brutalist-shadow" />

            <p className="mt-8 font-display text-2xl md:text-3xl font-semibold leading-tight text-balance">
              Full-stack &amp; AI engineer — builds systems that{" "}
              <span className="bg-[color:var(--coral)] px-2">secure</span>,{" "}
              <span className="bg-[color:var(--yellow)] px-2">hide</span>, and{" "}
              <span className="bg-[color:var(--blue)] text-white px-2">surface</span> information.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <SquishyButton href="mailto:iampranay2@gmail.com" variant="ink">
                <Mail size={18} /> iampranay2@gmail.com
              </SquishyButton>
              <SquishyButton href="tel:+919100320096" variant="coral">
                <Phone size={18} /> +91 9100320096
              </SquishyButton>
              <SquishyButton
                href="https://www.linkedin.com/in/tangirala-venkata-raghavendra-pranay-796118301/"
                variant="blue"
              >
                <Linkedin size={18} /> LinkedIn
              </SquishyButton>
              <SquishyButton href="https://github.com/TvrPranay" variant="lime">
                <Github size={18} /> GitHub
              </SquishyButton>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <Section
        id="experience"
        className="px-4 md:px-10 py-16 md:py-24 bg-[color:var(--violet)] text-white border-y-[3px] border-[color:var(--ink)]"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2 className="font-display font-bold text-5xl md:text-7xl leading-none">Experience</h2>
            <span className="font-mono text-sm bg-[color:var(--lime)] text-[color:var(--ink)] brutalist-border rounded-full px-4 py-1">
              01 / EXP
            </span>
          </div>

          <div className="mt-10 rounded-3xl bg-[color:var(--canvas)] text-[color:var(--ink)] brutalist-border p-6 md:p-10 brutalist-shadow-yellow">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display font-bold text-3xl md:text-5xl">Apollo 24/7</h3>
              <span className="font-mono text-sm md:text-base">May – Jul 2025</span>
            </div>
            <p className="mt-1 font-semibold text-lg md:text-xl">Software Developer Intern</p>

            <ul className="mt-6 grid md:grid-cols-2 gap-4 md:gap-6">
              {[
                "Built a full-stack ONDC-integrated medicine ordering platform enabling real-time inventory access across 100+ pharmacies, sustaining 99.9% uptime under 100+ concurrent production requests.",
                "Integrated a GPT-4 chatbot into the customer support pipeline, increasing resolution efficiency by 40% and reducing average response time significantly.",
                "Deployed containerized backend services on AWS EC2 using Docker and Kubernetes-based orchestration, along with Nginx and Gunicorn.",
                "Designed ONDC-compliant checkout APIs that reduced payment latency and improved transaction success rate.",
              ].map((point, i) => (
                <li
                  key={i}
                  className="rounded-2xl border-2 border-[color:var(--ink)] p-4 md:p-5 bg-white"
                >
                  <span className="inline-block font-mono text-xs mb-2 bg-[color:var(--ink)] text-white px-2 py-0.5 rounded">
                    0{i + 1}
                  </span>
                  <p className="leading-relaxed">{point}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" className="px-4 md:px-10 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2 className="font-display font-bold text-5xl md:text-7xl leading-none">
              Selected Projects
            </h2>
            <span className="font-mono text-sm bg-[color:var(--coral)] brutalist-border rounded-full px-4 py-1">
              02 / WORK
            </span>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8 md:gap-10" style={{ perspective: 1200 }}>
            <TiltCard color="blue" className="text-white">
              <div className="text-white">
                <span className="inline-block font-mono text-xs bg-white text-[color:var(--blue)] px-2 py-0.5 rounded">
                  Jul – Sep 2025
                </span>
                <h3 className="mt-3 font-display font-bold text-3xl leading-tight">ID-Pay</h3>
                <p className="mt-1 font-semibold">Secure Student Payment System</p>
                <p className="mt-4 leading-relaxed text-white/95">
                  A college-wide payment platform with student ID-based authentication, OTP
                  verification, and barcode scanning for multi-factor access control.
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  <li>• Built REST APIs with Flask.</li>
                  <li>
                    • Optimized MySQL through indexing and schema normalization, cutting query
                    response time by 40%.
                  </li>
                  <li>
                    • End-to-end encrypted transaction logging for ACID compliance and full
                    auditability.
                  </li>
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Flask", "MySQL", "REST APIs", "OTP"].map((t) => (
                    <span
                      key={t}
                      className="text-xs font-semibold bg-white text-[color:var(--blue)] rounded-full px-2 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>

            <TiltCard color="coral">
              <span className="inline-block font-mono text-xs bg-[color:var(--ink)] text-white px-2 py-0.5 rounded">
                Dec 2024 – Mar 2025
              </span>
              <h3 className="mt-3 font-display font-bold text-3xl leading-tight">Stegano-Link</h3>
              <p className="mt-1 font-semibold">Image Steganography System</p>
              <p className="mt-4 leading-relaxed">
                A Python tool that embeds and extracts secure data inside images with imperceptible
                visual distortion, using ML techniques.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>• Hybrid watermarking combining spatial and frequency-domain methods.</li>
                <li>• Increased resistance to steganalysis attacks and improved data integrity.</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Python", "OpenCV", "ML", "DWT"].map((t) => (
                  <span
                    key={t}
                    className="text-xs font-semibold bg-[color:var(--ink)] text-white rounded-full px-2 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </TiltCard>

            <TiltCard color="lime">
              <span className="inline-block font-mono text-xs bg-[color:var(--ink)] text-white px-2 py-0.5 rounded">
                In progress · Under review
              </span>
              <h3 className="mt-3 font-display font-bold text-3xl leading-tight">
                Medical Image Watermarking
              </h3>
              <p className="mt-1 font-semibold">PCA · DCT · DWT</p>
              <p className="mt-4 leading-relaxed">
                Securing medical images with PCA–DCT–DWT watermarking — an invisible watermark that
                lets the system detect tampering and recover the original image automatically.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>• Tamper detection at the pixel-block level.</li>
                <li>• Self-recovery of altered regions from embedded reference.</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {["PCA", "DCT", "DWT", "NumPy"].map((t) => (
                  <span
                    key={t}
                    className="text-xs font-semibold bg-[color:var(--ink)] text-white rounded-full px-2 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </TiltCard>
          </div>
        </div>
      </Section>

      {/* RESEARCH */}
      <Section
        id="research"
        className="px-4 md:px-10 py-16 md:py-24 bg-[color:var(--ink)] text-[color:var(--canvas)] border-y-[3px] border-[color:var(--ink)]"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2 className="font-display font-bold text-5xl md:text-7xl leading-none">
              Research &amp;
              <br />
              <span className="bg-[color:var(--yellow)] text-[color:var(--ink)] px-3 inline-block -rotate-1">
                Publications
              </span>
            </h2>
            <span className="font-mono text-sm bg-[color:var(--lime)] text-[color:var(--ink)] brutalist-border rounded-full px-4 py-1">
              03 / PAPERS
            </span>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8" style={{ perspective: 1200 }}>
            <TiltCard color="yellow">
              <span className="inline-block font-mono text-xs bg-[color:var(--ink)] text-white px-2 py-0.5 rounded">
                Accepted · RECCAP 2026
              </span>
              <h3 className="mt-3 font-display font-bold text-2xl leading-tight">
                Deep Learning with Predictive Uncertainty for Alzheimer's Detection from MRI
              </h3>
              <p className="mt-2 text-sm font-semibold">
                IEEE Malabar &amp; Kerala Section · IIT Palakkad · May 2026
              </p>
              <p className="mt-4 leading-relaxed">
                Uses an EfficientNet deep learning model on brain MRI scans to detect Alzheimer's
                disease, and also estimates how confident the model is in each prediction — so
                doctors know when to trust it and when to double-check.
              </p>
            </TiltCard>

            <TiltCard color="violet" className="text-white">
              <div className="text-white">
                <span className="inline-block font-mono text-xs bg-white text-[color:var(--violet)] px-2 py-0.5 rounded">
                  Accepted · IDBA 2026
                </span>
                <h3 className="mt-3 font-display font-bold text-2xl leading-tight">
                  Graph-Based vs. Retrieval-Augmented Question Answering
                </h3>
                <p className="mt-2 text-sm font-semibold">
                  6th International Conference · ACM Indore Chapter · Springer LNNS
                </p>
                <p className="mt-4 leading-relaxed text-white/95">
                  Compares two ways of building question-answering systems — one using knowledge
                  graphs, one using Retrieval-Augmented Generation (RAG) — to see which answers more
                  accurately and when each approach wins.
                </p>
              </div>
            </TiltCard>

            <TiltCard color="coral">
              <span className="inline-block font-mono text-xs bg-[color:var(--ink)] text-white px-2 py-0.5 rounded">
                Under Review · Springer Q1
              </span>
              <h3 className="mt-3 font-display font-bold text-2xl leading-tight">
                Securing Medical Images with PCA–DCT–DWT Watermarking
              </h3>
              <p className="mt-2 text-sm font-semibold">Tamper Detection and Self-Recovery</p>
              <p className="mt-4 leading-relaxed">
                Embeds an invisible watermark in medical images using PCA, DCT, and DWT so any
                tampering can be detected — and the original image can be recovered automatically
                without needing a backup.
              </p>
            </TiltCard>
          </div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" className="px-4 md:px-10 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2 className="font-display font-bold text-5xl md:text-7xl leading-none">
              The{" "}
              <span className="bg-[color:var(--blue)] text-white px-3 inline-block -rotate-1">
                Toolkit
              </span>
            </h2>
            <span className="font-mono text-sm bg-[color:var(--yellow)] brutalist-border rounded-full px-4 py-1">
              04 / STACK
            </span>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {skillGroups.map((g) => (
              <div
                key={g.title}
                className="rounded-3xl brutalist-border p-6 md:p-8 bg-white brutalist-shadow"
              >
                <h3 className="font-display font-bold text-2xl md:text-3xl">{g.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2 md:gap-3">
                  {g.items.map((it) => (
                    <SkillTag key={it} label={it} color={g.color} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* EDUCATION */}
      <Section
        id="education"
        className="px-4 md:px-10 py-16 md:py-24 bg-[color:var(--blue)] text-white border-y-[3px] border-[color:var(--ink)]"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2 className="font-display font-bold text-5xl md:text-7xl leading-none">Education</h2>
            <span className="font-mono text-sm bg-[color:var(--yellow)] text-[color:var(--ink)] brutalist-border rounded-full px-4 py-1">
              05 / EDU
            </span>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                deg: "B.Tech, Computer Science Engineering (Artificial Intelligence)",
                school: "Amrita Vishwa Vidyapeetham, Amaravati",
                dates: "Sep 2023 – Jun 2027",
                score: "CGPA 8.25 / 10",
                color: "var(--lime)",
              },
              {
                deg: "Class XII · Intermediate",
                school: "Keshav Smarak Junior College (Telangana State Board)",
                dates: "Jun 2021 – May 2023",
                score: "90.6%",
                color: "var(--coral)",
              },
              {
                deg: "Class X · Secondary",
                school: "The Mother's Integral School (Telangana State Board)",
                dates: "Completed May 2021",
                score: "CGPA 9.8 / 10",
                color: "var(--yellow)",
              },
            ].map((e, i) => (
              <div
                key={i}
                className="rounded-3xl brutalist-border p-6 bg-[color:var(--canvas)] text-[color:var(--ink)]"
                style={{ boxShadow: `8px 8px 0 0 var(--ink)` }}
              >
                <span
                  className="inline-block font-mono text-xs px-2 py-0.5 rounded brutalist-border"
                  style={{ backgroundColor: e.color }}
                >
                  {e.dates}
                </span>
                <h3 className="mt-3 font-display font-bold text-xl leading-tight">{e.deg}</h3>
                <p className="mt-2 text-sm font-semibold">{e.school}</p>
                <p className="mt-3 font-display font-bold text-3xl">{e.score}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl brutalist-border p-6 md:p-8 bg-[color:var(--canvas)] text-[color:var(--ink)]">
              <h3 className="font-display font-bold text-2xl md:text-3xl">Coursework</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Data Structures & Algorithms",
                  "Machine Learning",
                  "Operating Systems",
                  "Deep Learning",
                  "Object-Oriented Programming",
                  "Computer Networking",
                  "Database Management Systems",
                ].map((c) => (
                  <span
                    key={c}
                    className="text-sm font-semibold bg-[color:var(--lime)] brutalist-border rounded-full px-3 py-1"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl brutalist-border p-6 md:p-8 bg-[color:var(--canvas)] text-[color:var(--ink)]">
              <h3 className="font-display font-bold text-2xl md:text-3xl">Certifications</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "AWS Certified Cloud Practitioner",
                  "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
                  "Python for Data Science, AI & Development (IBM)",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="mt-1 shrink-0 w-3 h-3 rounded-sm bg-[color:var(--coral)] border-2 border-[color:var(--ink)]" />
                    <span className="font-semibold">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* FOOTER / CTA */}
      {/* (legacy footer removed below; replaced with card-like footer spec) */}
      {/* footer starts */}
      <footer className="mx-auto mt-24 w-[min(1200px,94%)] pb-10">
        <div className="relative overflow-hidden rounded-[40px] bg-[color:var(--blue)] px-8 pt-14 pb-12 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.25)] brutalist-border">
          {/* decorative bleeding shapes */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[color:var(--yellow)]" />
          <div className="pointer-events-none absolute -left-10 -bottom-8 h-32 w-32 rotate-[-12deg] bg-[color:var(--coral)]" />

          <div className="relative">
            <div className="inline-flex items-center rounded-full border-2 border-[color:var(--ink)] bg-white px-5 py-2">
              <span className="font-display text-xs font-black tracking-widest text-[color:var(--ink)]">
                LET'S BUILD SOMETHING
              </span>
            </div>

            <h2 className="mt-6 font-display text-6xl sm:text-7xl font-black leading-[0.92]">
              <span className="text-white">Got a hard</span>
              <br />
              <span className="text-[color:var(--lime)]">problem?</span>
              <br />
              <span className="text-white">Send it over.</span>
            </h2>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="mailto:iampranay2@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-[color:var(--ink)] shadow-[0_10px_25px_-18px_rgba(0,0,0,0.35)] border-4 border-[color:var(--ink)]"
              >
                <Mail size={18} /> iampranay2@gmail.com
              </a>
              <a
                href="tel:+919100320096"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--yellow)] px-6 py-3 text-sm font-black text-[color:var(--ink)] shadow-[0_10px_25px_-18px_rgba(0,0,0,0.35)] border-4 border-[color:var(--ink)]"
              >
                <Phone size={18} /> +91 91003 20096
              </a>
              <a
                href="https://github.com/"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] px-6 py-3 text-sm font-black text-white shadow-[0_10px_25px_-18px_rgba(0,0,0,0.35)] border-4 border-[color:var(--ink)]"
              >
                <Github size={18} /> GitHub
              </a>
              <a
                href="https://linkedin.com/"
                className="inline-flex items-center gap-2 rounded-full bg-[color:var(--coral)] px-6 py-3 text-sm font-black text-[color:var(--ink)] shadow-[0_10px_25px_-18px_rgba(0,0,0,0.35)] border-4 border-[color:var(--ink)]"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>

            <div className="mt-10 text-sm font-semibold text-[rgba(255,92,92,0.85)]">
              © 2026 Tangirala Venkata Raghavendra Pranay.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
