import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  Linkedin,
  Target,
  Search,
  Globe,
  Palette,
  Video,
  LayoutPanelTop,
  MapPin,
  BarChart3,
  CheckCircle2,
  Compass,
  Rocket,
  TrendingUp,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data                                                                 */
/* ------------------------------------------------------------------ */

const STATS = [
  { value: 4, suffix: "+", label: "Years in performance marketing" },
  { value: 50, suffix: "+", label: "Brands served" },
  { value: 5, suffix: "Cr+", prefix: "\u20B9", label: "Lifetime ad spend managed" },
  { value: 5000, suffix: "+", label: "Campaigns managed" },
  { value: 100, suffix: "K+", label: "Qualified leads generated" },
];

const COMPANIES = [
  "Pathway Partners",
  "Dream Visa",
  "Seabird Education",
  "Housing Acres",
  "Kingfisher Overseas",
  "Billioniq",
  "Sharry Mann",
  "Smart Worldwide Solution",
  "Chawlas2",
  "Yummy Brownie",
];

const SERVICES = [
  { icon: Target, title: "Meta Ads", desc: "Full-funnel campaigns built on audience data, not guesswork." },
  { icon: Search, title: "Google Ads", desc: "Search, Performance Max and remarketing tuned for intent." },
  { icon: TrendingUp, title: "SEO", desc: "Technical, on-page and content strategy for durable rankings." },
  { icon: Globe, title: "Website development", desc: "Fast, conversion-first sites built to move visitors to enquiry." },
  { icon: LayoutPanelTop, title: "Landing pages", desc: "Purpose-built pages designed around a single conversion goal." },
  { icon: MapPin, title: "Google Business Profile", desc: "Local visibility and reputation, optimised for discovery." },
  { icon: Palette, title: "Graphic design", desc: "Brand-consistent creative for every ad and touchpoint." },
  { icon: Video, title: "Video editing", desc: "Short-form and ad-ready cuts built for retention." },
  { icon: BarChart3, title: "Analytics", desc: "Clear reporting that ties spend directly to business results." },
];

const PROCESS = [
  { icon: Compass, title: "Audit", desc: "A full read of your current marketing, funnel and data — what's working, what's leaking budget." },
  { icon: Target, title: "Strategy", desc: "A channel plan and roadmap built around your growth targets, not a generic playbook." },
  { icon: Rocket, title: "Execute", desc: "Campaigns, pages and creative shipped, tested and iterated in fast cycles." },
  { icon: TrendingUp, title: "Scale", desc: "Winning channels get more budget and structure as results compound." },
];

/* ------------------------------------------------------------------ */
/* Small utilities                                                      */
/* ------------------------------------------------------------------ */

function useInView(options) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        obs.disconnect();
      }
    }, options || { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);
  return [ref, inView];
}

function Counter({ value, suffix = "", prefix = "" }) {
  const [ref, inView] = useInView();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView({ threshold: 0.15 });
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0px)" : "translateY(18px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Signature hero visual — an actual growth curve, not a stock graphic */
/* ------------------------------------------------------------------ */

function GrowthChart() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  const path =
    "M0,210 C40,205 60,190 90,185 C130,178 150,150 190,140 C230,130 250,160 290,140 C330,120 350,90 390,80 C430,70 450,95 490,70 C530,45 560,40 600,10";

  return (
    <div ref={ref} className="relative w-full">
      <svg viewBox="0 0 600 240" className="w-full h-auto" preserveAspectRatio="none">
        <defs>
          <linearGradient id="growthStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#00C2FF" />
          </linearGradient>
          <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00C2FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00C2FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d={`${path} L600,240 L0,240 Z`} fill="url(#growthFill)" />

        <path
          d={path}
          fill="none"
          stroke="url(#growthStroke)"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{
            strokeDasharray: 900,
            strokeDashoffset: inView ? 0 : 900,
            transition: "stroke-dashoffset 1.8s cubic-bezier(0.16,1,0.3,1)",
          }}
        />

        <circle
          cx="600"
          cy="10"
          r="6"
          fill="#00C2FF"
          style={{
            opacity: inView ? 1 : 0,
            transition: "opacity 0.4s ease 1.6s",
          }}
        />
      </svg>

      <div
        className="absolute top-1 right-2 md:right-4 rounded-2xl bg-white/90 backdrop-blur border border-slate-200 px-3 py-2 shadow-sm"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0px)" : "translateY(-8px)",
          transition: "opacity 0.6s ease 1.5s, transform 0.6s ease 1.5s",
        }}
      >
        <p className="text-[11px] text-slate-500 leading-none mb-1">Qualified leads</p>
        <p className="text-sm font-semibold text-slate-900 leading-none">+312% YoY</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Layout building blocks                                               */
/* ------------------------------------------------------------------ */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Approach", href: "#approach" },
    { label: "Results", href: "#results" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur border-b border-slate-200 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="font-semibold text-slate-900 tracking-tight">
          Punit Sharma
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-2xl bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 hover:bg-blue-700 transition-colors"
          >
            Book a strategy call
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-slate-900"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-slate-200 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-slate-700"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="rounded-2xl bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 text-center"
          >
            Book a strategy call
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="pt-36 pb-20 md:pt-44 md:pb-28 px-6 md:px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <Reveal>
          <p className="text-sm font-semibold text-blue-600 tracking-wide mb-4">
            Performance Marketing Consultant &middot; SEO Strategist &middot; Digital Growth Specialist
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
            Helping businesses generate more leads, improve search visibility and scale through
            data-driven digital marketing.
          </h1>
          <p className="mt-6 text-lg text-slate-500 leading-relaxed max-w-xl">
            I partner with founders and marketing teams on Meta Ads, Google Ads, SEO, websites and
            analytics — built to be measured against one thing: business results.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 text-white font-semibold px-6 py-3.5 hover:bg-blue-700 transition-colors"
            >
              Book a strategy call
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#results"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 text-slate-900 font-semibold px-6 py-3.5 hover:border-slate-400 transition-colors"
            >
              View results
            </a>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <GrowthChart />
        </Reveal>
      </div>
    </section>
  );
}

function StatsBar() {
  return (
    <section id="results" className="px-6 md:px-8 py-14 border-y border-slate-200 bg-slate-50">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <div className="text-center md:text-left">
              <p className="text-3xl md:text-4xl font-bold text-slate-900">
                <Counter value={s.value} suffix={s.suffix} prefix={s.prefix} />
              </p>
              <p className="mt-1.5 text-sm text-slate-500 leading-snug">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CompanyLogos() {
  return (
    <section className="px-6 md:px-8 py-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-sm font-medium text-slate-400 mb-8">
          Trusted by businesses across industries
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {COMPANIES.map((c) => (
            <span key={c} className="text-slate-400 font-semibold text-sm md:text-base tracking-tight">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="px-6 md:px-8 py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="text-sm font-semibold text-blue-600 mb-3">What I do</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight max-w-2xl">
            Every channel a growing business needs, under one strategy.
          </h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 3) * 100}>
                <div className="h-full rounded-3xl bg-white border border-slate-200 p-7 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="approach" className="px-6 md:px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="text-sm font-semibold text-blue-600 mb-3">How we work together</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight max-w-2xl">
            A repeatable process, not a one-off campaign.
          </h2>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-4 gap-8">
          {PROCESS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 100}>
                <div className="relative pl-0">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-slate-400">
                      Step {i + 1} of {PROCESS.length}
                    </span>
                  </div>
                  <h3 className="font-semibold text-slate-900 text-lg">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{p.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  const points = [
    "4+ years running performance marketing for real, measured business outcomes",
    "Worked across immigration, education, real estate, food and franchise businesses",
    "One point of accountability across ads, SEO, website and analytics",
  ];

  return (
    <section id="about" className="px-6 md:px-8 py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-slate-900 to-slate-700 flex items-end p-8">
            <div>
              <p className="text-white font-semibold text-xl">Punit Sharma</p>
              <p className="text-slate-300 text-sm mt-1">Performance Marketing Consultant</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-sm font-semibold text-blue-600 mb-3">About</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            A growth partner, not a freelancer for hire.
          </h2>
          <p className="mt-5 text-slate-500 leading-relaxed">
            I work as an extension of your team — auditing what's already running, building the
            strategy behind it, and staying accountable to leads, enquiries and revenue rather than
            just impressions and clicks.
          </p>
          <ul className="mt-7 space-y-3.5">
            {points.map((pt) => (
              <li key={pt} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-600 leading-relaxed">{pt}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="px-6 md:px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="rounded-[32px] bg-gradient-to-br from-slate-900 to-[#020617] px-8 py-16 md:py-20 text-center relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(600px circle at 50% 0%, rgba(0,194,255,0.18), transparent 60%)",
              }}
            />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight max-w-2xl mx-auto">
                Ready to turn your marketing spend into predictable growth?
              </h2>
              <p className="mt-4 text-slate-400 max-w-xl mx-auto">
                Book a call and I'll walk through where your funnel is losing leads — and what
                fixing it could be worth.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white text-slate-900 font-semibold px-7 py-3.5 hover:bg-slate-100 transition-colors"
              >
                Book a strategy call
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 md:px-8 py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <p className="text-sm font-semibold text-blue-600 mb-3">Get in touch</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Let's talk about your next growth phase.
          </h2>
          <p className="mt-4 text-slate-500">
            Reach out directly, or send a note and I'll get back to you within a day.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+918988435343"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-6 py-3.5 font-semibold text-slate-900 hover:border-slate-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
              +91 89884 35343
            </a>
            <a
              href="mailto:punitsharma19971@gmail.com"
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 text-white px-6 py-3.5 font-semibold hover:bg-blue-700 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email me
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 md:px-8 py-10 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} Punit Sharma. All rights reserved.</p>
        <a
          href="https://linkedin.com/in/punitsharmanhn"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 transition-colors"
        >
          <Linkedin className="w-4 h-4" />
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* Root                                                                 */
/* ------------------------------------------------------------------ */

export default function PunitSharmaSite() {
  return (
    <div className="min-h-screen bg-white text-slate-900" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
      />
      <Navbar />
      <Hero />
      <StatsBar />
      <CompanyLogos />
      <Services />
      <Process />
      <About />
      <CTASection />
      <Contact />
      <Footer />
    </div>
  );
}
