/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Code, Layout, Settings, Cpu, Database, Wrench
} from 'lucide-react';

const SKILLS_CATEGORIES = [
  {
    title: 'Languages',
    icon: <Code size={15} className="text-violet-400" />,
    items: ['Python', 'Java']
  },
  {
    title: 'Frontend Web',
    icon: <Layout size={15} className="text-cyan-400" />,
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS']
  },
  {
    title: 'Backend Systems',
    icon: <Settings size={15} className="text-amber-400" />,
    items: ['Django Framework', 'RESTful APIs', 'JSON Gateway']
  },
  {
    title: 'AI Concepts',
    icon: <Cpu size={15} className="text-emerald-400" />,
    items: ['Natural Language Processing (NLP)', 'Convolutional Neural Networks (CNN)', 'Rule-Based Models']
  },
  {
    title: 'Database Core',
    icon: <Database size={15} className="text-blue-400" />,
    items: ['MySQL', 'SQL Queries', 'Relational Schemas']
  },
  {
    title: 'Developer Tools',
    icon: <Wrench size={15} className="text-purple-400" />,
    items: ['Git', 'GitHub', 'VS Code Studio']
  }
];

export default function SkillsGrid() {
  return (
    <div className="space-y-6">
      
      {/* Visual skills lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SKILLS_CATEGORIES.map((cat, idx) => (
          <div key={idx} className="bg-slate-900/40 border border-slate-850 p-4 rounded-2xl space-y-3 hover:border-slate-800 transition-all">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 bg-slate-950 border border-slate-850 rounded-lg">
                {cat.icon}
              </div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">{cat.title}</h4>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((skill, num) => (
                <span key={num} className="px-2.5 py-1 bg-slate-950/60 border border-slate-900 text-slate-400 text-xs font-mono rounded-lg hover:text-white hover:border-violet-600/30 transition-all cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

