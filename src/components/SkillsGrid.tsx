import { useState } from 'react';
import { skillCategories } from '../data';
import { Search, Sparkles, Filter, Code, Cloud, Database, Cpu, BrainCircuit, ShieldCheck, Binary, CheckCircle } from 'lucide-react';

export default function SkillsGrid() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cloud': return <Cloud className="h-5 w-5 text-cyan-400" />;
      case 'GitMerge': return <Cpu className="h-5 w-5 text-emerald-400" />;
      case 'Database': return <Database className="h-5 w-5 text-amber-400" />;
      case 'Code': return <Code className="h-5 w-5 text-indigo-400" />;
      case 'Cpu': return <Cpu className="h-5 w-5 text-pink-400" />;
      case 'BrainCircuit': return <BrainCircuit className="h-5 w-5 text-purple-400" />;
      case 'ShieldCheck': return <ShieldCheck className="h-5 w-5 text-sky-400" />;
      case 'Binary': return <Binary className="h-5 w-5 text-teal-400" />;
      default: return <Sparkles className="h-5 w-5 text-slate-400" />;
    }
  };

  // Filter skills by category and search input
  const lowercaseSearch = searchTerm.toLowerCase();
  
  const filteredCategories = skillCategories
    .map(cat => {
      // If we are looking for a specific category, filter parents
      if (selectedCategory !== 'All' && cat.category !== selectedCategory) {
        return null;
      }
      
      const matchedSkills = cat.skills.filter(skill => 
        skill.toLowerCase().includes(lowercaseSearch) ||
        cat.category.toLowerCase().includes(lowercaseSearch)
      );

      if (matchedSkills.length === 0 && searchTerm !== '') {
        return null;
      }

      return {
        ...cat,
        skills: searchTerm !== '' ? matchedSkills : cat.skills
      };
    })
    .filter((cat): cat is NonNullable<typeof cat> => cat !== null);

  return (
    <div className="space-y-6" id="skills-section">
      {/* Search and Category Quick-Filters row */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search programming languages, cloud providers, databases, formats..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition"
            id="skills-search-input"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-300 font-mono"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <Filter className="h-4 w-4 text-slate-400 shrink-0 hidden sm:block" />
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg shrink-0 transition ${
              selectedCategory === 'All'
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                : 'bg-slate-900 text-slate-400 border border-slate-800/80 hover:bg-slate-800'
            }`}
            id="filter-tag-all"
          >
            All Areas ({skillCategories.length})
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setSelectedCategory(cat.category)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg shrink-0 transition ${
                selectedCategory === cat.category
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'bg-slate-900 text-slate-400 border border-slate-800/80 hover:bg-slate-800'
              }`}
              id={`filter-tag-${cat.category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {cat.category}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Skills Cards */}
      {filteredCategories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCategories.map((cat) => (
            <div
              key={cat.category}
              className="p-5 rounded-2xl bg-slate-950/40 border border-slate-800/60 hover:border-slate-800 hover:bg-slate-900/10 transition duration-300 flex flex-col justify-between"
              id={`skill-card-${cat.category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                    {getCategoryIcon(cat.iconName)}
                  </div>
                  <h4 className="text-sm font-bold text-white tracking-wide uppercase">
                    {cat.category}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, index) => {
                    const isMatched = searchTerm !== '' && skill.toLowerCase().includes(lowercaseSearch);
                    return (
                      <span
                        key={index}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition duration-200 ${
                          isMatched 
                            ? 'bg-cyan-400 text-slate-950 font-bold border border-cyan-300'
                            : 'bg-slate-900/60 text-slate-300 border border-slate-800/50 hover:border-slate-700/80'
                        }`}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-900/60 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Enterprise Suite</span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-3 w-3 text-cyan-400" /> Fully Compliant
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center rounded-2xl bg-slate-950/40 border border-slate-800/60 space-y-2">
          <p className="text-slate-400 font-medium">No technical skills matching your search.</p>
          <button
            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
            className="text-xs text-cyan-400 underline font-mono cursor-pointer"
          >
            Reset filter queries
          </button>
        </div>
      )}
    </div>
  );
}
