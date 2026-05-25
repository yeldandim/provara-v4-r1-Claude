import { useState, useEffect, useRef } from "react";

const ORANGE = "#f5820b";
const ORANGE_DARK = "#d06d08";

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); observer.disconnect(); }
    }, { threshold });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function CountUp({ target, suffix = "", duration = 2000 }) {
  const [val, setVal] = useState(0);
  const [ref, inView] = useInView();
  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target, duration]);
  return <span ref={ref}>{val}{suffix}</span>;
}

const capabilities = [
  {
    icon: "⬡",
    title: "Project Controls",
    desc: "Earned value management, cost forecasting, and integrated cost-schedule reporting that gives owners and contractors a single defensible view of project health.",
    tags: ["EVM", "Cost Forecasting", "Variance Analysis"],
  },
  {
    icon: "◈",
    title: "Scheduling",
    desc: "CPM schedules, baseline maintenance, and delay analysis built to survive litigation. We build schedules that work on the site and hold up in arbitration.",
    tags: ["CPM", "Primavera P6", "MS Project"],
  },
  {
    icon: "⬟",
    title: "Claims & Dispute Support",
    desc: "Expert preparation and review of delay, disruption, and inefficiency claims. Forensic schedule analysis, quantum calculation, and testimony support.",
    tags: ["Delay Analysis", "Quantum", "Expert Testimony"],
  },
  {
    icon: "⬠",
    title: "Construction Advisory",
    desc: "Owner's representation, constructability review, and risk management services that protect your project from the first estimate through final closeout.",
    tags: ["Owner's Rep", "Risk Mgmt", "Closeout"],
  },
];

const sectors = [
  { label: "Healthcare & Life Sciences", pct: 32 },
  { label: "Infrastructure & Transportation", pct: 28 },
  { label: "Commercial & Mixed-Use", pct: 24 },
  { label: "Industrial & Energy", pct: 16 },
];

const metrics = [
  { val: 2.4, suffix: "B+", label: "Project Value Controlled" },
  { val: 340, suffix: "+", label: "Schedules Delivered" },
  { val: 97, suffix: "%", label: "Client Retention Rate" },
  { val: 18, suffix: " yrs", label: "Collective Expertise" },
];

const testimonials = [
  {
    quote: "Provara found $4.2M in legitimate claim entitlement our previous consultant missed entirely. They don't just report problems — they solve them.",
    author: "VP of Project Development",
    company: "Regional Healthcare System",
  },
  {
    quote: "The schedule they built for our transit expansion withstood three years of FHWA scrutiny. That's the kind of defensible work that protects a project.",
    author: "Program Director",
    company: "Metropolitan Transit Authority",
  },
  {
    quote: "When our GC submitted a $12M claim, Provara's forensic analysis reduced our exposure to under $2M. Exceptional work.",
    author: "Chief Financial Officer",
    company: "Private Developer",
  },
];

export default function App() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(i => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-white text-zinc-950" style={{ fontFamily: "'Barlow', sans-serif" }}>

      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Barlow+Condensed:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

      {/* NAV */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.08)" : "none",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#">
            <img src="/logo-full.jpg" alt="Provara" className="h-10 w-auto object-contain" />
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {["Capabilities", "Who We Serve", "Our Approach", "Contact"].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm font-semibold tracking-wide text-zinc-700 hover:text-zinc-950 transition"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "12px" }}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="mailto:info@provarausa.com"
              className="rounded-full px-6 py-3 text-sm font-bold text-white transition-all"
              style={{ background: ORANGE, fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.06em", textTransform: "uppercase", fontSize: "12px" }}
              onMouseOver={e => e.currentTarget.style.background = ORANGE_DARK}
              onMouseOut={e => e.currentTarget.style.background = ORANGE}
            >
              Request a Review →
            </a>
          </div>

          <button className="lg:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`h-0.5 bg-zinc-950 block transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
              <span className={`h-0.5 bg-zinc-950 block transition-all ${menuOpen ? "opacity-0" : ""}`}></span>
              <span className={`h-0.5 bg-zinc-950 block transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
            </div>
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-zinc-100 px-6 py-6 flex flex-col gap-5">
            {["Capabilities", "Who We Serve", "Our Approach", "Contact"].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-base font-bold text-zinc-800"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.08em", textTransform: "uppercase" }}
                onClick={() => setMenuOpen(false)}
              >{item}</a>
            ))}
            <a href="mailto:info@provarausa.com" className="rounded-full px-6 py-3 text-center text-sm font-bold text-white mt-2"
              style={{ background: ORANGE, fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Request a Review
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-zinc-950">
        {/* Background texture */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.85)), url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>

        {/* Orange accent */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10" style={{
          background: `linear-gradient(135deg, transparent 0%, ${ORANGE} 100%)`,
        }}></div>
        <div className="absolute right-24 top-24 w-px h-48 opacity-30" style={{ background: ORANGE }}></div>
        <div className="absolute right-32 top-24 w-px h-32 opacity-20" style={{ background: ORANGE }}></div>

        <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-24 w-full">
          <div className="max-w-5xl">
            <div
              className="inline-flex items-center gap-3 mb-8"
              style={{
                opacity: 1,
                animation: "fadeSlideIn 0.8s ease both",
              }}
            >
              <div className="h-px w-12" style={{ background: ORANGE }}></div>
              <span className="text-xs font-black tracking-widest text-zinc-400"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.3em", textTransform: "uppercase" }}>
                Project Controls · Scheduling · Claims · Advisory
              </span>
            </div>

            <h1
              className="font-black text-white leading-none mb-8"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(3.5rem, 9vw, 8rem)",
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
                lineHeight: 0.9,
                animation: "fadeSlideIn 0.8s ease 0.15s both",
              }}
            >
              Control the<br />
              <span style={{ color: ORANGE }}>Project.</span><br />
              Not the Other<br />Way Around.
            </h1>

            <p
              className="text-zinc-400 max-w-2xl mb-12 leading-relaxed"
              style={{
                fontSize: "1.125rem",
                animation: "fadeSlideIn 0.8s ease 0.3s both",
                fontWeight: 300,
              }}
            >
              Provara delivers construction management intelligence — from
              first schedule to final closeout. We give owners, GCs, and
              subcontractors the clarity, accountability, and defensible
              documentation that protects projects and resolves disputes.
            </p>

            <div
              className="flex flex-wrap gap-4"
              style={{ animation: "fadeSlideIn 0.8s ease 0.45s both" }}
            >
              <a
                href="#contact"
                className="rounded-full px-8 py-4 font-black text-black transition-all hover:scale-105 active:scale-100"
                style={{
                  background: ORANGE,
                  fontFamily: "'Barlow Condensed', sans-serif",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontSize: "13px",
                }}
              >
                Request Project Review
              </a>
              <a
                href="#capabilities"
                className="rounded-full px-8 py-4 font-black text-white border border-white/20 transition-all hover:border-white/50"
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontSize: "13px",
                }}
              >
                View Capabilities
              </a>
            </div>
          </div>

          {/* Metric strip */}
          <div
            className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-px border border-white/10 rounded-2xl overflow-hidden"
            style={{ animation: "fadeSlideIn 0.8s ease 0.6s both" }}
          >
            {metrics.map((m) => (
              <div key={m.label} className="bg-white/5 backdrop-blur-sm px-8 py-7">
                <div
                  className="font-black leading-none mb-2"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "2.5rem",
                    color: ORANGE,
                  }}
                >
                  <CountUp target={m.val} suffix={m.suffix} />
                </div>
                <div className="text-zinc-500 text-xs tracking-widest uppercase" style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.15em" }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ animation: "bounce 2s infinite" }}>
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-zinc-500"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-zinc-500"></div>
        </div>
      </section>

      {/* TAGLINE STRIP */}
      <section className="bg-zinc-100 border-y border-zinc-200 py-5 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 flex items-center gap-12">
          <img src="/linear-tagline.jpg" className="h-8 object-contain opacity-70" alt="Provara tagline" />
          <div className="hidden md:flex items-center gap-8 text-xs font-bold tracking-widest text-zinc-400 uppercase"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.2em" }}>
            {["Vision Aligned", "Value Assured", "Claims Defended", "Schedules Built to Last"].map((t, i) => (
              <span key={t} className="flex items-center gap-3">
                {i > 0 && <span className="w-1 h-1 rounded-full bg-zinc-300"></span>}
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="py-32 px-6">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12" style={{ background: ORANGE }}></div>
              <span className="text-xs font-black tracking-widest text-zinc-400 uppercase"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.25em" }}>
                What We Do
              </span>
            </div>
            <h2
              className="font-black text-zinc-950 max-w-3xl mb-16"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
                lineHeight: 0.95,
              }}
            >
              Built for control,<br />
              <span style={{ color: ORANGE }}>not just</span> reporting.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((cap, i) => (
              <FadeIn key={cap.title} delay={i * 100}>
                <div
                  className="group rounded-3xl border border-zinc-200 p-10 transition-all duration-300 hover:border-transparent hover:shadow-2xl cursor-default"
                  style={{ "--hover-shadow": `0 20px 60px rgba(245,130,11,0.12)` }}
                  onMouseOver={e => {
                    e.currentTarget.style.boxShadow = "0 20px 60px rgba(245,130,11,0.12)";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.boxShadow = "";
                    e.currentTarget.style.borderColor = "";
                  }}
                >
                  <div className="flex items-start justify-between mb-8">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black"
                      style={{ background: `${ORANGE}18`, color: ORANGE }}
                    >
                      {cap.icon}
                    </div>
                    <span className="text-xs font-black text-zinc-300 transition-colors"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                      0{i + 1}
                    </span>
                  </div>

                  <h3
                    className="font-black mb-4 text-zinc-950"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "1.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {cap.title}
                  </h3>

                  <p className="text-zinc-600 leading-relaxed mb-8 font-light" style={{ fontSize: "0.95rem" }}>
                    {cap.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {cap.tags.map(tag => (
                      <span
                        key={tag}
                        className="rounded-full px-3 py-1 text-xs font-bold"
                        style={{
                          background: "rgba(0,0,0,0.04)",
                          color: "#666",
                          fontFamily: "'Barlow Condensed', sans-serif",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF / APPROACH */}
      <section id="our-approach" className="bg-zinc-950 py-32 px-6 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-20 items-center">
            <FadeIn>
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-px w-12" style={{ background: ORANGE }}></div>
                  <span className="text-xs font-black tracking-widest text-zinc-500 uppercase"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.25em" }}>
                    Our Approach
                  </span>
                </div>
                <h2
                  className="font-black leading-none mb-8"
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: "clamp(2.5rem, 4.5vw, 3.5rem)",
                    textTransform: "uppercase",
                  }}
                >
                  Documentation that<br />
                  <span style={{ color: ORANGE }}>wins disputes.</span><br />
                  Schedules that<br />
                  survive scrutiny.
                </h2>
                <p className="text-zinc-400 leading-relaxed font-light mb-10" style={{ fontSize: "1rem" }}>
                  Construction disputes are won or lost on documentation quality.
                  Every schedule we build, every report we issue, every claim we
                  prepare is structured to hold up under adversarial review — because
                  the standard for a project in progress is the same as the standard
                  for one in litigation.
                </p>

                {[
                  { num: "01", title: "Understand the Project DNA", body: "We start with the contract, the CPM, the cost baseline, and the change order log. Context drives everything." },
                  { num: "02", title: "Build Defensible Systems", body: "Schedules, cost reports, and risk registers built to live on the jobsite and survive arbitration." },
                  { num: "03", title: "Protect Your Position", body: "Proactive notice, contemporaneous documentation, and claim preparation before problems become disputes." },
                ].map((step, i) => (
                  <div key={step.num} className={`flex gap-6 ${i < 2 ? "mb-8" : ""}`}>
                    <div
                      className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xs font-black"
                      style={{
                        border: `1.5px solid ${ORANGE}`,
                        color: ORANGE,
                        fontFamily: "'Barlow Condensed', sans-serif",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {step.num}
                    </div>
                    <div>
                      <div className="font-bold text-white mb-1" style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.05em", textTransform: "uppercase", fontSize: "0.9rem" }}>{step.title}</div>
                      <div className="text-zinc-500 text-sm font-light leading-relaxed">{step.body}</div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Testimonials */}
            <FadeIn delay={200}>
              <div className="relative">
                <div
                  className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl opacity-10"
                  style={{ background: ORANGE }}
                ></div>

                {testimonials.map((t, i) => (
                  <div
                    key={i}
                    className="rounded-3xl p-10 border border-white/10 transition-all duration-700"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      opacity: activeTestimonial === i ? 1 : 0,
                      position: i === 0 ? "relative" : "absolute",
                      inset: i > 0 ? 0 : "auto",
                      transform: activeTestimonial === i ? "translateY(0)" : "translateY(12px)",
                      pointerEvents: activeTestimonial === i ? "auto" : "none",
                    }}
                  >
                    <div className="text-5xl mb-6 font-black leading-none" style={{ color: ORANGE, fontFamily: "'Barlow Condensed', sans-serif" }}>"</div>
                    <p className="text-white text-lg leading-relaxed font-light mb-8" style={{ fontSize: "1.05rem" }}>
                      {t.quote}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-black"
                        style={{ background: ORANGE, color: "black", fontFamily: "'Barlow Condensed', sans-serif" }}>
                        {t.author.split(" ").map(w => w[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">{t.author}</div>
                        <div className="text-zinc-500 text-xs">{t.company}</div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex gap-2 mt-6">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTestimonial(i)}
                      className="h-1 rounded-full transition-all duration-300"
                      style={{
                        width: activeTestimonial === i ? "32px" : "8px",
                        background: activeTestimonial === i ? ORANGE : "rgba(255,255,255,0.2)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section id="who-we-serve" className="py-32 px-6">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12" style={{ background: ORANGE }}></div>
              <span className="text-xs font-black tracking-widest text-zinc-400 uppercase"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.25em" }}>
                Who We Serve
              </span>
            </div>
            <h2
              className="font-black text-zinc-950 mb-16"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
                lineHeight: 0.95,
              }}
            >
              Every stakeholder.<br />
              <span style={{ color: ORANGE }}>One standard</span> of control.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              {
                title: "Owners & Developers",
                body: "We serve as your eyes on the project — independent cost, schedule, and risk reporting that puts you in control of your investment.",
                icon: "🏗",
              },
              {
                title: "General Contractors",
                body: "CPM scheduling, change order support, and claims preparation that protects your margin and your relationships.",
                icon: "📐",
              },
              {
                title: "Subcontractors",
                body: "Documentation, delay analysis, and claim preparation for subcontractors who need a sophisticated voice in complex disputes.",
                icon: "🔩",
              },
              {
                title: "Institutions",
                body: "Program controls, owner's rep services, and funding compliance for healthcare, education, and government owners.",
                icon: "🏛",
              },
            ].map((c, i) => (
              <FadeIn key={c.title} delay={i * 80}>
                <div className="h-full rounded-3xl bg-zinc-950 p-8 text-white">
                  <div className="text-3xl mb-6">{c.icon}</div>
                  <h3
                    className="font-black mb-4 text-white"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "1.3rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {c.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed font-light">{c.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Sector breakdown */}
          <FadeIn>
            <div className="rounded-3xl border border-zinc-200 p-10">
              <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 items-center">
                <div>
                  <div className="text-xs font-black tracking-widest text-zinc-400 uppercase mb-4"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.25em" }}>
                    Project Experience by Sector
                  </div>
                  <h3
                    className="font-black text-zinc-950 mb-4"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "1.75rem",
                      textTransform: "uppercase",
                    }}
                  >
                    Deep sector expertise across the most complex project types.
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed font-light">
                    Our team has delivered controls and scheduling services on
                    programs ranging from $2M fit-outs to $800M infrastructure
                    programs.
                  </p>
                </div>
                <div className="flex flex-col gap-5">
                  {sectors.map((s, i) => (
                    <div key={s.label}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-semibold text-zinc-700">{s.label}</span>
                        <span className="text-sm font-black" style={{ color: ORANGE, fontFamily: "'Barlow Condensed', sans-serif" }}>{s.pct}%</span>
                      </div>
                      <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                        <FadeIn delay={i * 120}>
                          <div
                            className="h-full rounded-full transition-all duration-1000"
                            style={{ width: `${s.pct}%`, background: ORANGE }}
                          ></div>
                        </FadeIn>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 px-6 bg-zinc-50">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2.5rem] bg-zinc-950 overflow-hidden">
            <div className="grid lg:grid-cols-[1fr_1fr]">
              {/* Left panel */}
              <div className="p-12 lg:p-16 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-px w-12" style={{ background: ORANGE }}></div>
                    <span className="text-xs font-black tracking-widest text-zinc-500 uppercase"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.25em" }}>
                      Get Started
                    </span>
                  </div>
                  <h2
                    className="font-black text-white leading-none mb-8"
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "clamp(2.5rem, 4.5vw, 3.5rem)",
                      textTransform: "uppercase",
                    }}
                  >
                    Bring control<br />
                    back to the<br />
                    <span style={{ color: ORANGE }}>project.</span>
                  </h2>
                  <p className="text-zinc-500 font-light leading-relaxed mb-12">
                    Tell us what you're working on. We'll follow up within one
                    business day with an initial assessment and a clear path forward.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    { label: "Email", val: "info@provarausa.com" },
                    { label: "Phone", val: "Available on request" },
                  ].map(item => (
                    <div key={item.label}>
                      <div className="text-xs font-black text-zinc-600 uppercase mb-1"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.2em" }}>
                        {item.label}
                      </div>
                      <div className="text-white font-medium">{item.val}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-12">
                  <img src="/logo-monogram.jpg" className="h-20 w-auto object-contain opacity-30" alt="" />
                </div>
              </div>

              {/* Form */}
              <div className="bg-white p-12 lg:p-16">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-zinc-950 border-t border-white/5 px-6 py-12 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <img src="/logo-full.jpg" className="h-8 w-auto object-contain mb-4 opacity-80" alt="Provara" />
              <p className="text-zinc-600 text-sm font-light max-w-xs">
                Construction management intelligence for the projects that matter.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-8 text-sm text-zinc-500">
              {["Capabilities", "Who We Serve", "Our Approach", "Contact"].map(item => (
                <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className="hover:text-white transition"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "11px", fontWeight: 700 }}>
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-4">
            <p className="text-zinc-700 text-xs" style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.1em" }}>
              © {new Date().getFullYear()} Provara. All rights reserved.
            </p>
            <p className="text-zinc-700 text-xs" style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.1em" }}>
              Vision Aligned · Value Assured
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-8px); }
        }
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", projectType: "", description: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry from ${form.name} — ${form.company}`);
    const body = encodeURIComponent(
      `Name / Company: ${form.name} / ${form.company}\n\nProject Type: ${form.projectType}\n\nDescription:\n${form.description}`
    );
    window.open(`mailto:info@provarausa.com?subject=${subject}&body=${body}`);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center py-20">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-6"
          style={{ background: `${ORANGE}18` }}>✓</div>
        <h3 className="font-black text-zinc-950 text-2xl mb-3"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", textTransform: "uppercase" }}>
          Email Draft Ready
        </h3>
        <p className="text-zinc-500 text-sm max-w-xs">
          Your email client has opened with a pre-filled draft. Send it when you're ready — we'll respond within one business day.
        </p>
        <button onClick={() => setSubmitted(false)} className="mt-8 text-sm text-zinc-400 hover:text-zinc-600 underline">
          Start over
        </button>
      </div>
    );
  }

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1.5px solid #e5e7eb",
    fontSize: "14px",
    fontFamily: "'Barlow', sans-serif",
    outline: "none",
    transition: "border-color 0.2s",
    color: "#111",
    background: "#fafafa",
  };

  const labelStyle = {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#6b7280",
    marginBottom: "6px",
    display: "block",
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 h-full">
      <h3 className="font-black text-zinc-950 mb-2"
        style={{ fontFamily: "'Barlow Condensed', sans-serif", textTransform: "uppercase", fontSize: "1.25rem", letterSpacing: "0.02em" }}>
        Tell us about your project
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label style={labelStyle}>Your Name</label>
          <input
            type="text"
            required
            placeholder="Jane Smith"
            value={form.name}
            onChange={e => setForm({...form, name: e.target.value})}
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = ORANGE}
            onBlur={e => e.target.style.borderColor = "#e5e7eb"}
          />
        </div>
        <div>
          <label style={labelStyle}>Company</label>
          <input
            type="text"
            placeholder="Acme Construction"
            value={form.company}
            onChange={e => setForm({...form, company: e.target.value})}
            style={inputStyle}
            onFocus={e => e.target.style.borderColor = ORANGE}
            onBlur={e => e.target.style.borderColor = "#e5e7eb"}
          />
        </div>
      </div>

      <div>
        <label style={labelStyle}>Project Type</label>
        <select
          value={form.projectType}
          onChange={e => setForm({...form, projectType: e.target.value})}
          style={{ ...inputStyle, appearance: "none" }}
          onFocus={e => e.target.style.borderColor = ORANGE}
          onBlur={e => e.target.style.borderColor = "#e5e7eb"}
        >
          <option value="">Select a service area...</option>
          <option>Project Controls</option>
          <option>CPM Scheduling</option>
          <option>Claims & Dispute Support</option>
          <option>Construction Advisory</option>
          <option>Owner's Representation</option>
          <option>Other / Multiple</option>
        </select>
      </div>

      <div className="flex-1">
        <label style={labelStyle}>Project Description</label>
        <textarea
          required
          placeholder="Brief description of the project, current challenges, and what you need..."
          value={form.description}
          onChange={e => setForm({...form, description: e.target.value})}
          style={{ ...inputStyle, minHeight: "140px", resize: "none" }}
          onFocus={e => e.target.style.borderColor = ORANGE}
          onBlur={e => e.target.style.borderColor = "#e5e7eb"}
        />
      </div>

      <button
        type="submit"
        className="rounded-2xl py-4 font-black text-black text-sm w-full transition-all hover:opacity-90 active:scale-98"
        style={{
          background: ORANGE,
          fontFamily: "'Barlow Condensed', sans-serif",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontSize: "13px",
        }}
      >
        Send Project Inquiry →
      </button>

      <p className="text-center text-xs text-zinc-400">
        Opens your email client with a pre-filled draft. We respond within 1 business day.
      </p>
    </form>
  );
}
