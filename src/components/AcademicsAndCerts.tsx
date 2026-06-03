import { certifications, education, researchWorks } from '../data';
import { Award, GraduationCap, Calendar, ShieldCheck, CheckCircle2, BookOpen, ExternalLink } from 'lucide-react';

export default function AcademicsAndCerts() {
  return (
    <div className="space-y-6" id="certs-section">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Certifications Card */}
        <div className="p-6 rounded-2xl bg-slate-950/40 border border-slate-800/60 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Professional Certifications</h4>
                <p className="text-[11px] text-slate-500 font-mono">Verified Credential Assets</p>
              </div>
            </div>

            <div className="space-y-3.5">
              {certifications.map((cert) => (
                <div 
                  key={cert.title} 
                  className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/40 flex items-start gap-3 hover:border-cyan-500/30 transition duration-200"
                >
                  <CheckCircle2 className="h-4.5 w-4.5 text-cyan-400 mt-0.5 shrink-0" />
                  <div>
                    <h5 className="text-xs font-bold text-slate-100 leading-snug">
                      {cert.title}
                    </h5>
                    <p className="text-[10px] text-slate-500 font-mono mt-1">
                      Issued by <span className="text-slate-400">{cert.issuer}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-900/60 flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span>Active Credentials</span>
            <span>Last Auditor Sync: June 2026</span>
          </div>
        </div>

        {/* Academic Qualifications Card */}
        <div className="p-6 rounded-2xl bg-slate-950/40 border border-slate-800/60 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Academic Background</h4>
                <p className="text-[11px] text-slate-500 font-mono">Formal Engineering Pedigree</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/40 flex items-start gap-4 hover:border-indigo-500/30 transition duration-200">
              <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400 mt-1 shrink-0">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-indigo-400 tracking-wider">Postgraduate Degree</span>
                <h5 className="text-sm font-bold text-slate-100 leading-snug">
                  {education.degree}
                </h5>
                <p className="text-xs text-slate-400">
                  {education.university}
                </p>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500 mt-3 pt-2">
                  <Calendar className="h-3 w-3" />
                  <span>Major focus in Distributed Systems & Database Paradigms</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-900/60 flex items-center justify-between text-[10px] text-slate-400 font-mono">
            <span>GPA: In good standing</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3 w-3 text-indigo-400" /> Fully Accredited
            </span>
          </div>
        </div>
      </div>

      {/* Research Works Section */}
      <div className="p-6 rounded-2xl bg-slate-950/40 border border-slate-800/60 shadow-xl">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Academic & Applied Research Works</h4>
            <p className="text-[11px] text-slate-500 font-mono">Published Papers & Conference Proceedings</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {researchWorks.map((work) => (
            <div 
              key={work.title}
              className="p-4 rounded-xl bg-slate-900/30 border border-slate-850/60 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-emerald-500/20 hover:bg-slate-900/40 transition duration-250 group"
            >
              <div className="space-y-2 max-w-3xl">
                <h5 className="text-xs md:text-sm font-bold text-slate-100 leading-snug group-hover:text-emerald-300 transition-colors">
                  {work.title}
                </h5>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400">
                    {work.status}
                  </span>
                </div>
              </div>

              <div className="shrink-0 mt-2 md:mt-0">
                <a
                  href={work.link}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-800 hover:border-emerald-500/30 hover:bg-emerald-500/10 text-xs text-slate-300 hover:text-emerald-400 rounded-lg font-mono tracking-wide transition shadow-sm"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {work.displayLink}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
