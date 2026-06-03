import { useState } from 'react';
import { experiences } from '../data';
import { Calendar, MapPin, Building, ChevronDown, ChevronUp, Search, Briefcase } from 'lucide-react';

export default function ExperienceCard() {
  const [activeCompanyIndex, setActiveCompanyIndex] = useState<number>(0);
  const [bulletSearchQuery, setBulletSearchQuery] = useState('');
  const [expandedDetails, setExpandedDetails] = useState<boolean>(true);

  const activeExp = experiences[activeCompanyIndex];

  // Helper matching bullets to potential search term (e.g. searching "Snowflake" or "PySpark" or "KPI")
  const filteredBullets = activeExp.bullets.filter(bullet =>
    bullet.toLowerCase().includes(bulletSearchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6" id="experience-section">
      {/* Experience Sub-Layout (Sidebar navigation for companies, Rightside for bullet points) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Timeline Navigation Pane */}
        <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-3 lg:pb-0 scrollbar-none border-b lg:border-b-0 lg:border-r border-slate-800/85 lg:pr-4">
          {experiences.map((exp, idx) => (
            <button
              key={exp.company}
              onClick={() => {
                setActiveCompanyIndex(idx);
                // maintain expansion
              }}
              className={`w-full text-left p-4 rounded-xl transition duration-200 shrink-0 lg:shrink flex flex-col md:flex-row lg:flex-col justify-between items-start lg:items-stretch gap-2 group ${
                activeCompanyIndex === idx
                  ? 'bg-slate-900 border border-slate-800 text-white shadow-lg'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border border-transparent'
              }`}
              id={`company-nav-${exp.company.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="flex items-center gap-3">
                <span className={`block h-3 w-3 rounded-full ${exp.logoBg || 'bg-slate-600'}`}></span>
                <div>
                  <h4 className="font-bold text-sm text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {exp.company}
                  </h4>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{exp.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-1 sm:mt-0 font-mono text-[10px] text-slate-500 self-end lg:self-start lg:mt-3">
                <Calendar className="h-3 w-3" />
                <span>{exp.period}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Right Side: Interactive Details Pane */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950/40 border border-slate-800/80 shadow-xl space-y-4">
            
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/60">
              <div>
                <h3 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-cyan-400" />
                  {activeExp.role}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1">
                  <span className="flex items-center gap-1 font-semibold text-slate-300">
                    <Building className="h-3.5 w-3.5 text-slate-500" />
                    {activeExp.company}
                  </span>
                  <span className="text-slate-700">•</span>
                  <span className="flex items-center gap-1 font-mono text-[11px]">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" />
                    {activeExp.location}
                  </span>
                  <span className="text-slate-700">•</span>
                  <span className="flex items-center gap-1 font-mono text-[11px] text-cyan-400">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    {activeExp.period}
                  </span>
                </div>
              </div>

              {/* Expand Toggle */}
              <button
                onClick={() => setExpandedDetails(!expandedDetails)}
                className="text-xs font-mono text-slate-500 hover:text-slate-300 flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800/80"
                id="btn-toggle-expansion"
              >
                {expandedDetails ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" />
                    Collapse Duties
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" />
                    Expand Duties
                  </>
                )}
              </button>
            </div>

            {/* Keyword Search in Experience Duties */}
            {expandedDetails && (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder={`Search metrics, algorithms, or tools in this ${activeExp.company} role (e.g. PySpark, Spark SQL, HIPAA)...`}
                  value={bulletSearchQuery}
                  onChange={(e) => setBulletSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-900/60 border border-slate-800/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
                  id={`experience-${activeExp.company.toLowerCase().replace(/\s+/g, '-')}-search`}
                />
              </div>
            )}

            {/* Bullets Showcase */}
            {expandedDetails ? (
              <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredBullets.length > 0 ? (
                  filteredBullets.map((bullet, idx) => (
                    <div key={idx} className="flex gap-3 items-start group">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 group-hover:scale-125 transition-transform"></span>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {bullet}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 font-mono text-center py-6">
                    No duties matching search query. Reset terms to display achievements.
                  </p>
                )}
              </div>
            ) : (
              <div className="text-sm text-slate-400 py-2 italic font-mono text-center bg-slate-900/20 rounded-xl border border-slate-900">
                Responsibilities are compacted. Click &quot;Expand Duties&quot; to review the full technical contributions list.
              </div>
            )}

            {/* Technology stack used tags in this role */}
            <div className="pt-4 border-t border-slate-800/60">
              <h5 className="text-[10px] font-mono uppercase text-slate-500 tracking-wider mb-2.5">
                Technology Environment & Tooling
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {activeExp.environment.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-[10px] font-mono rounded bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700 transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
