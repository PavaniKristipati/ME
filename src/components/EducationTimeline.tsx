/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GraduationCap, Calendar, Trophy, BookOpen } from 'lucide-react';

const EDUCATION_DATA = [
  {
    institution: 'Malla Reddy Engineering College',
    degree: 'B.Tech in Computer Science and Engineering',
    duration: '2023 – 2027',
    performance: 'CGPA: 8.96 / 10',
    details: 'Pursuing core engineering foundations specializing in Python, object-oriented systems, data structures, backend web frameworks, and foundational intelligence concepts (NLP, CNN).',
    active: true,
  },
  {
    institution: 'Narayana Junior College',
    degree: 'Senior Secondary / Intermediate (MPC)',
    duration: '2021 – 2023',
    performance: 'Percentage: 94.7%',
    details: 'Completed advanced senior secondary curriculum specializing in Mathematics, Physics, and Chemistry (MPC) on high merit parameters.',
    active: false,
  },
  {
    institution: 'Narayana Concept School',
    degree: 'Secondary School Education (SSC)',
    duration: 'Graduated 2021',
    performance: 'CGPA: 10.0 / 10',
    details: 'Achieved a perfect historical GPA of 10.0 out of 10 list parameters, manifesting excellence in mathematical problem solving and science studies.',
    active: false,
  }
];

export default function EducationTimeline() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <GraduationCap className="text-violet-500" size={18} />
        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">Academic Qualifications</h4>
      </div>

      <div className="relative border-l border-slate-800 ml-3.5 pl-6 space-y-6">
        {EDUCATION_DATA.map((edu, index) => (
          <div key={index} className="relative group">
            {/* Round icon node */}
            <span className={`absolute -left-[31px] top-1.5 w-5 h-5 rounded-full flex items-center justify-center transition-all ${
              edu.active 
                ? 'bg-violet-600 border border-violet-400 text-white shadow-md shadow-violet-500/20' 
                : 'bg-slate-900 border border-slate-800 text-slate-500 group-hover:border-violet-600 group-hover:text-violet-400'
            }`}>
              {index === 0 ? <GraduationCap size={10} /> : <BookOpen size={10} />}
            </span>

            {/* Hover card */}
            <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-xl group-hover:border-slate-800 transition-all space-y-2 relative overflow-hidden">
              {edu.active && (
                <div className="absolute right-0 top-0 w-2 h-full bg-violet-600 rounded-r-xl"></div>
              )}

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-1.5">
                <div>
                  <h4 className="text-sm font-semibold text-slate-100 font-display group-hover:text-violet-400 transition-colors">
                    {edu.institution}
                  </h4>
                  <p className="text-xs text-slate-300 font-medium mt-0.5">{edu.degree}</p>
                </div>
                
                <div className="flex items-center gap-3.5 text-xs font-mono ml-0 md:ml-auto">
                  <div className="flex items-center gap-1 text-slate-500">
                    <Calendar size={11} />
                    <span>{edu.duration}</span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-850 px-2 py-0.5 rounded-md text-cyan-400 font-bold">
                    <Trophy size={11} className="text-amber-500" />
                    <span>{edu.performance}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                {edu.details}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
