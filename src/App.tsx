import { useState, useEffect } from 'react';
import { 
  Database, ShieldCheck, Mail, Phone, Linkedin, MapPin, 
  ArrowRight, Download, Terminal, Cpu, Award, RefreshCw, 
  FileText, Network, CheckCircle2, Sliders, Server, Menu, X, Code, ExternalLink
} from 'lucide-react';

import { personalInfo, experiences, skillCategories, researchWorks } from './data';
import PipelineVisualizer from './components/PipelineVisualizer';
import SkillsGrid from './components/SkillsGrid';
import ExperienceCard from './components/ExperienceCard';
import AcademicsAndCerts from './components/AcademicsAndCerts';

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTraditionalCV, setShowTraditionalCV] = useState(false);

  // Handle active navigation item based on window scroll positioning
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'skills', 'experience', 'credentials', 'pipeline', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when traditional CV modal is active
  useEffect(() => {
    if (showTraditionalCV) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showTraditionalCV]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div id="portfolio-root" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative">
      {/* Background visual graphics - glow matrices */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* STICKY MAIN HEADER NAVIGATION BAR */}
      <nav className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('about')}>
            <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 font-mono text-sm font-bold tracking-tight flex items-center gap-1.5 border border-cyan-500/20 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
              <Database className="h-4.5 w-4.5 text-cyan-400" />
              PS.DB
            </span>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight text-white leading-none">PRAGYAN SHARMA</h1>
              <p className="text-[10px] font-mono text-slate-400 tracking-wider">SENIOR DATA ENGINEER</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {[
              { id: 'about', label: 'About' },
              { id: 'skills', label: 'Expertise Areas' },
              { id: 'experience', label: 'Experience' },
              { id: 'credentials', label: 'Certs & Education' },
              { id: 'pipeline', label: 'Pipeline Sandbox' },
              { id: 'contact', label: 'Contact' },
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition duration-150 cursor-pointer ${
                  activeSection === section.id
                    ? 'bg-slate-900 border border-slate-800 text-cyan-400 font-bold'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
                id={`nav-link-${section.id}`}
              >
                {section.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {/* Direct Traditional CV Toggle button */}
            <button
              onClick={() => setShowTraditionalCV(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-semibold hover:border-cyan-500/40 hover:text-white transition cursor-pointer"
              id="nav-btn-traditional-cv"
            >
              <FileText className="h-3 w-3" />
              Print traditional CV
            </button>

            <a
              href={`mailto:${personalInfo.email}`}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold font-mono tracking-wider transition"
            >
              HIRE ENG
            </a>
          </div>

          {/* Mobile Hamburguer Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 transition"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-slate-900 flex flex-col gap-2 bg-slate-950/95 rounded-xl p-4 shadow-xl">
            {[
              { id: 'about', label: 'About Summary' },
              { id: 'skills', label: 'Expertise Fields' },
              { id: 'experience', label: 'Experience Details' },
              { id: 'credentials', label: 'Credentials' },
              { id: 'pipeline', label: 'Interactive Sandbox' },
              { id: 'contact', label: 'Contact Info' },
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`py-2 text-left px-3 rounded-lg text-sm font-semibold transition ${
                  activeSection === section.id
                    ? 'bg-slate-900 text-cyan-400 font-bold'
                    : 'text-slate-400'
                }`}
                id={`mobile-nav-${section.id}`}
              >
                {section.label}
              </button>
            ))}

            <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-900/60">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowTraditionalCV(true);
                }}
                className="py-2.5 px-3 rounded-lg bg-slate-900 border border-slate-800 text-center text-xs font-semibold text-slate-300"
              >
                Print traditional CV
              </button>
              <a
                href={`mailto:${personalInfo.email}`}
                className="py-2.5 px-3 rounded-lg bg-cyan-500 text-slate-950 text-center text-xs font-bold font-mono"
              >
                HIRE ENG
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* PORTFOLIO BODY CONTAINER */}
      <main className="max-w-7xl mx-auto px-6 py-12 flex-1 w-full space-y-24 z-10">

        {/* SECTION 1: ABOUT / SUMMARY HERO */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-6 scroll-mt-24">
          <div className="lg:col-span-7 space-y-7">
            
            {/* Top PRAGYAN SHARMA badge matching screenshot */}
            <div className="flex items-center gap-3 text-xs md:text-sm font-extrabold tracking-widest text-cyan-400 uppercase font-mono">
              <div className="w-12 h-0.5 bg-cyan-400"></div>
              <span>PRAGYAN SHARMA</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-none">
                Senior Data <br /> Engineer
              </h1>
              <p className="text-base md:text-lg text-slate-400 leading-relaxed max-w-2xl font-mono">
                Building scalable data platforms and high-performance pipelines across healthcare and banking. 8+ years of engineering elite data solutions.
              </p>
            </div>

            {/* Quick Summary Highlights bullets (Restoring the previous highlights) */}
            <div className="space-y-3.5 pl-1 py-1">
              {personalInfo.summary.map((phrase, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-slate-300 text-sm leading-relaxed">{phrase}</p>
                </div>
              ))}
            </div>

            {/* Contacts & Social Link Bars (Restored both primary and alternative actions) */}
            <div className="flex flex-wrap gap-4 pt-4 items-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold font-mono tracking-wider shadow-[0_0_20px_rgba(34,211,238,0.2)] transition active:scale-95 cursor-pointer"
                id="hero-view-experience"
              >
                View Experience
              </button>
              
              <button
                onClick={() => setShowTraditionalCV(true)}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-200 text-xs font-semibold border border-slate-800 transition active:scale-95 cursor-pointer"
                id="hero-traditional-cv"
              >
                <FileText className="h-4 w-4 text-cyan-400" />
                View Traditional CV
              </button>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-cyan-400 border border-slate-800 transition flex items-center justify-center gap-1.5 text-xs text-slate-300 font-mono"
                id="hero-linkedin-link"
              >
                <Linkedin className="h-4.5 w-4.5 text-cyan-400" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <button
                onClick={() => scrollToSection('contact')}
                className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-200 text-xs font-semibold border border-slate-800 transition active:scale-95 cursor-pointer"
                id="hero-get-in-touch"
              >
                Get in Touch
              </button>
            </div>

          </div>

          {/* Right Side: Metrics Dashboard Board */}
          <div className="lg:col-span-5 relative">
            <div className="p-8 rounded-3xl bg-slate-950/50 border border-slate-900 shadow-2xl relative overflow-hidden space-y-6">
              
              {/* background visuals */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-900">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                  <Terminal className="h-4 w-4 text-slate-400" />
                  <span>pragyan_analytics.py</span>
                </div>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>

              {/* Grid of Key Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">EXPERIENCE</span>
                  <span className="text-3xl font-extrabold text-white block mt-1 tracking-tight">8+ Yrs</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">Enterprise Big Data</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block">OPTIMIZATIONS</span>
                  <span className="text-3xl font-extrabold text-white block mt-1 tracking-tight">30%+</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">Latency Deficit drop</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block">VOLUME LOAD</span>
                  <span className="text-3xl font-extrabold text-white block mt-1 tracking-tight">Multi-TB</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">Incremental datasets</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80">
                  <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block">COMPLIANCE</span>
                  <span className="text-3xl font-extrabold text-white block mt-1 tracking-tight">100%</span>
                  <span className="text-[10px] text-slate-400 mt-1 block">HIPAA / GDPR / PCI</span>
                </div>
              </div>

              {/* Core capabilities badge row */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">MAJOR DOMAIN FOCUS</span>
                <div className="flex flex-wrap gap-2">
                  {['Healthcare Claims', 'Banking & Credit', 'Lakehouse Systems', 'AI/ML & Generative AI'].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-[10px] font-mono rounded bg-slate-900/80 text-slate-300 border border-slate-800/50">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Pinned visual graphic decorative note */}
            <div className="absolute -bottom-4 right-4 bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-[10px] text-slate-400 font-mono flex items-center gap-2 shadow-lg select-none">
              <ShieldCheck className="h-4.5 w-4.5 text-cyan-400" />
              <span>Full-Stack Cloud Certified</span>
            </div>
          </div>
        </section>

        {/* SECTION 2: TECHNICAL SKILLS AREAS GRID */}
        <section id="skills" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-900">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                <Code className="h-6.5 w-6.5 text-cyan-400" />
                Technical Capabilities Matrix
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Filter and query Pragyan’s extensive engineering stack spanning Azure, AWS, GCP, Streaming databases, and AI algorithms.
              </p>
            </div>
          </div>

          <SkillsGrid />
        </section>

        {/* SECTION 3: PROFESSIONAL EXPERIENCE CAREER */}
        <section id="experience" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-900">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                <Network className="h-6.5 w-6.5 text-cyan-400" />
                Professional Timeline
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                A review of Pragyan’s leadership role contributions at MetLife, Capital One, Guardian, and Signify.
              </p>
            </div>
          </div>

          <ExperienceCard />
        </section>

        {/* SECTION 4: CERTIFICATIONS AND EDUCATION GRID */}
        <section id="credentials" className="scroll-mt-24 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center justify-center gap-2">
              <Award className="h-6 w-6 text-cyan-400" />
              Accreditation & Academics
            </h2>
            <p className="text-sm text-slate-400">
              Verified certifications from cloud platforms and formal postgraduate computer science pedigree details.
            </p>
          </div>

          <AcademicsAndCerts />
        </section>

        {/* SECTION 5: INTERACTIVE PIPELINE VISUALIZER SANDBOX */}
        <section id="pipeline" className="scroll-mt-24 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center justify-center gap-2">
              <Sliders className="h-6 w-6 text-cyan-400" />
              Architectural Trace-Run Simulator
            </h2>
            <p className="text-sm text-slate-400">
              Trigger a real-time event signal scenario and watch individual PySpark, Delta Lake, and Kafka components coordinate dynamically below.
            </p>
          </div>

          <PipelineVisualizer />
        </section>

        {/* SECTION 6: DIRECT CONTACT INFORMATION */}
        <section id="contact" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-900">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                <Mail className="h-6.5 w-6.5 text-cyan-400" />
                Contact Info & Channels
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Reach out directly for full-time roles, consulting services, or custom cloud data platform alignments.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-slate-950/40 border border-slate-800/60 shadow-xl flex flex-col justify-between hover:border-cyan-500/20 transition duration-300">
              <div className="space-y-4">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest">Direct Email</h4>
                  <p className="text-xs font-bold text-slate-100 mt-1.5 break-all select-all font-mono">{personalInfo.email}</p>
                </div>
              </div>
              <div className="mt-6">
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="block text-center py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono text-xs font-bold rounded-lg transition"
                >
                  SEND EMAIL
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-slate-950/40 border border-slate-800/60 shadow-xl flex flex-col justify-between hover:border-indigo-500/20 transition duration-300">
              <div className="space-y-4">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest">Phone Call</h4>
                  <p className="text-xs font-bold text-slate-100 mt-1.5 font-mono">{personalInfo.phone}</p>
                </div>
              </div>
              <div className="mt-6">
                <a 
                  href={`tel:${personalInfo.phone}`}
                  className="block text-center py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-indigo-500/30 text-slate-300 hover:text-white font-mono text-xs font-semibold rounded-lg transition"
                >
                  CALL DIRECTLY
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="p-6 rounded-2xl bg-slate-950/40 border border-slate-800/60 shadow-xl flex flex-col justify-between hover:border-cyan-500/20 transition duration-300">
              <div className="space-y-4">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest">LinkedIn Profile</h4>
                  <p className="text-xs font-bold text-slate-100 mt-1.5 font-mono">linkedin.com/in/pragyansma</p>
                </div>
              </div>
              <div className="mt-6">
                <a 
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-center py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-cyan-500/30 text-slate-300 hover:text-white font-mono text-xs font-semibold rounded-lg transition"
                >
                  VIEW PROFILE
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-6 rounded-2xl bg-slate-950/40 border border-slate-800/60 shadow-xl flex flex-col justify-between hover:border-indigo-500/20 transition duration-300">
              <div className="space-y-4">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 w-fit">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest">Base Location</h4>
                  <p className="text-xs font-bold text-slate-100 mt-1.5 font-mono">{personalInfo.location}</p>
                </div>
              </div>
              <div className="mt-6">
                <span className="block text-center py-2 bg-slate-900/40 border border-slate-805 text-slate-500 font-mono text-xs rounded-lg select-none">
                  SECURE SIGNAL CHANNEL
                </span>
              </div>
            </div>
          </div>
        </section>
       </main>

      {/* FOOTER METADATA AND COMPLIANCE BAR */}
      <footer className="border-t border-slate-900 bg-slate-950 px-6 py-8 mt-12 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2 rounded bg-slate-900 text-[10px] font-mono text-cyan-400 border border-slate-800">
              SECURE SEED
            </span>
            <span>&copy; 2026 Pragyan Sharma. Built with Cloud Native Engineering React & Tailwind.</span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[10px]">
            <span className="text-slate-400 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3 text-emerald-400" /> HIPAA & SOC2 Compliant
            </span>
            <span>•</span>
            <span className="hover:text-slate-300 transition cursor-pointer" onClick={() => scrollToSection('about')}>
              Back To Top
            </span>
          </div>
        </div>
      </footer>

      {/* MODAL / OVERLAY: COMPREHENSIVE DETAILED CHRONOLOGICAL RESUME FOR SCANNING & PRINTING (TRADITIONAL VIEW) */}
      {showTraditionalCV && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm flex flex-col" 
          id="cv-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowTraditionalCV(false);
          }}
        >
          {/* Fixed top visual bar - always visible, never scrolls away! */}
          <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shadow-xl text-white print:hidden">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-cyan-400" />
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Traditional Curriculum Vitae</h3>
                <p className="text-[10px] font-mono text-slate-400">Complete Professional Document & Print Layout</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2.5">
              <button
                onClick={triggerPrint}
                className="flex items-center gap-1.5 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg text-xs font-bold font-mono tracking-wider transition cursor-pointer active:scale-95 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                id="btn-trigger-print"
              >
                <Download className="h-3.5 w-3.5 fill-current" />
                PRINT / SAVE PDF
              </button>
              <button
                onClick={() => setShowTraditionalCV(false)}
                className="flex items-center gap-1 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-bold transition cursor-pointer border border-slate-700 active:scale-95"
                id="btn-close-cv-modal"
              >
                <X className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">EXIT VIEW</span>
              </button>
            </div>
          </div>

          {/* Scrollable paper CV wrapper container */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-950/60 custom-scrollbar">
            <div className="bg-white text-slate-900 w-full max-w-4xl mx-auto rounded-2xl shadow-2xl p-6 sm:p-10 my-4 space-y-6 relative border border-slate-200 print:p-0 print:border-none print:shadow-none print:my-0 focus:outline-none">
              
              {/* Close 'X' bubble helper inside document side (Hides on print) */}
              <button
                onClick={() => setShowTraditionalCV(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition print:hidden"
                title="Exit Traditional View"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Resume Content Block for printer matching */}
              <div className="space-y-6 print:space-y-4">
                
                {/* Header Title Section */}
                <div className="text-center space-y-1 pb-4 border-b-2 border-slate-800">
                  <h1 className="text-3xl font-extrabold tracking-wide uppercase text-slate-900">PRAGYAN SHARMA</h1>
                  <h2 className="text-sm font-bold tracking-widest text-slate-600 font-mono">SENIOR DATA ENGINEER</h2>
                  <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-1 font-mono">
                    <span>{personalInfo.phone}</span>
                    <span>|</span>
                    <span>{personalInfo.location}</span>
                    <span>|</span>
                    <a href={`mailto:${personalInfo.email}`} className="underline hover:text-indigo-600">{personalInfo.email}</a>
                    <span>|</span>
                    <span>LinkedIn Profile</span>
                  </div>
                </div>

                {/* Summary Block */}
                <div className="space-y-1.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 border-b border-indigo-200 pb-0.5 font-mono">
                    PROFESSIONAL SUMMARY
                  </h3>
                  <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1 leading-relaxed">
                    <li>Results driven Data Engineer with 8+ years of experience building scalable data platforms and analytics solutions across healthcare and banking domains.</li>
                    <li>Experienced in designing cloud native data solutions across AWS, Azure, and GCP using modern big data and distributed processing technologies.</li>
                    <li>Developed high performance ETL/ELT and real time streaming pipelines using PySpark, Scala, Kafka, Airflow, and Databricks for multi terabyte datasets.</li>
                    <li>Built modern lakehouse and enterprise analytics architectures using Snowflake, Databricks, Microsoft Fabric, and cloud based data warehousing platforms.</li>
                    <li>Optimized Spark workloads, SQL transformations, and distributed data pipelines, improving processing efficiency and reducing reporting latency by 30%+.</li>
                    <li>Automated infrastructure provisioning and CI/CD deployments using Terraform, Docker, Kubernetes, Jenkins, GitLab CI/CD, and GitHub Actions.</li>
                    <li>Applied AI/ML and Generative AI technologies including TensorFlow, XGBoost, Azure OpenAI, OpenAI APIs, and LangChain to support predictive analytics and intelligent automation.</li>
                    <li>Strong expertise in data governance, dimensional modeling, and secure pipeline design with compliance to HIPAA, GDPR, and SOC2 standards.</li>
                  </ul>
                </div>

                {/* Skills Block */}
                <div className="space-y-1.5">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 border-b border-indigo-200 pb-0.5 font-mono">
                    TECHNICAL SKILLS
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-700 font-mono">
                    <div>
                      <span className="font-bold underline block text-slate-800">Cloud Platforms:</span>
                      <ul className="list-disc pl-4 space-y-0.5 mt-1">
                        <li><strong className="text-slate-900">Azure:</strong> ADF, Synapse, ADLS Gen2, SQL DB, Databricks, Purview, Monitor, DevOps, Event Hubs.</li>
                        <li><strong className="text-slate-900">AWS:</strong> Glue, Redshift, S3, RDS, Lambda, EMR, IAM, CodePipeline.</li>
                        <li><strong className="text-slate-900">GCP:</strong> BigQuery, Storage, Dataflow, Pub/Sub.</li>
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold underline block text-slate-800">Big Data & DBs:</span>
                      <ul className="list-disc pl-4 space-y-0.5 mt-1">
                        <li>Apache Spark (PySpark, Scala), Kafka, Airflow, Delta Lake, Snowflake, Fabric.</li>
                        <li>HDFS, Sqoop, Flume, Oozie, Hadoop, MySQL, MongoDB, HBase.</li>
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold underline block text-slate-800">Languages & Tools:</span>
                      <p className="mt-1 pl-1">Python, SQL, Scala, Java, Bash, REST APIs, Terraform, Docker, Kubernetes, GitHub Actions, Jenkins.</p>
                    </div>

                    <div>
                      <span className="font-bold underline block text-slate-800">AI / Compliance / BI:</span>
                      <p className="mt-1 pl-1">LangChain, Azure OpenAI, TensorFlow, XGBoost, HIPAA, GDPR, SOC2, PII, Power BI, Tableau.</p>
                    </div>
                  </div>
                </div>

                {/* Experience Chronological Block */}
                <div className="space-y-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 border-b border-indigo-200 pb-0.5 font-mono">
                    PROFESSIONAL EXPERIENCE
                  </h3>

                  {experiences.map((exp) => (
                    <div key={exp.company} className="space-y-1.5 break-inside-avoid">
                      <div className="flex justify-between items-center text-xs text-slate-900 font-bold uppercase">
                        <span>{exp.company} // {exp.role}</span>
                        <span className="text-[11px] font-mono lowercase normal-case">{exp.location} || {exp.period}</span>
                      </div>
                      <ul className="list-disc pl-5 text-[11px] text-slate-700 space-y-1 leading-normal">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i}>{bullet}</li>
                        ))}
                      </ul>
                      <div className="text-[10px] text-slate-500 pl-4 font-mono">
                        <strong>Environment:</strong> {exp.environment.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Academics Block */}
                <div className="space-y-1 pb-4 break-inside-avoid">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 border-b border-indigo-200 pb-0.5 font-mono">
                    EDUCATION & ACCREDITATION
                  </h3>
                  <div className="flex justify-between items-start text-xs text-slate-800 font-mono">
                    <div>
                      <strong className="text-slate-900">Masters in Computer Science</strong> - Texas A&M University, Commerce, TX
                    </div>
                  </div>
                  <div className="text-xs text-slate-700 font-mono mt-1">
                    <strong>Certifications:</strong> Azure Data Engineer DP-203 // AWS Certified Cloud Practitioner // Google Pro ML Engineer // Snowflake Pro Core
                  </div>
                </div>

                {/* Research Publications Block */}
                <div className="space-y-2 pb-4 break-inside-avoid">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 border-b border-indigo-200 pb-0.5 font-mono">
                    RESEARCH PUBLICATIONS
                  </h3>
                  <ul className="list-disc pl-5 text-[11px] text-slate-700 space-y-1.5 leading-relaxed">
                    {researchWorks.map((work, idx) => (
                      <li key={idx}>
                        <strong className="text-slate-950">{work.title}</strong> — <span className="italic">{work.status}</span>. <a href={work.link} target="_blank" rel="noreferrer" className="text-indigo-600 underline hover:text-indigo-800">{work.displayLink}</a>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Print Friendly footer info */}
              <div className="text-center text-[10px] text-slate-400 font-mono pt-4 border-t border-slate-200 hidden print:block">
                Pragyan Sharma Portfolio Inbound Connection (Reference Token: SECURE_SEED_2026_TX_AGG)
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
