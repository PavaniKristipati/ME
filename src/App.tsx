/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Github, Linkedin, Mail, Phone, MapPin, Sparkles, Award, 
  ExternalLink, FileText, Printer, Download, X, Lightbulb, 
  CheckCircle2, Users, Flame, Star, BookOpen, Presentation
} from 'lucide-react';
import ProjectLab from './components/ProjectLab';
import EducationTimeline from './components/EducationTimeline';
import SkillsGrid from './components/SkillsGrid';
import ContactForm from './components/ContactForm';

export default function App() {
  const [showResumeModal, setShowResumeModal] = useState(false);
  const avatarUrl = "/src/assets/images/developer_avatar_1782031668269.jpg";

  // Strengths list
  const STRENGTHS_DATA = [
    { title: "Strong Verbal Communication", desc: "Articulates concept logic, presentation plans and system guidelines fluently to tech cohorts." },
    { title: "Conceptual Clarity Mastery", desc: "Propensity to explain abstract algorithmic structures clearly and effectively." },
    { title: "Exemplary Team Collaboration", desc: "Active listener who fosters constructive development balances and collective goals." }
  ];

  // Leadership experiences
  const LEADERSHIP_DATA = [
    {
      title: "vishesh Technical Coordinator",
      event: "Central-Level Technical Symposium & Exposition",
      desc: "Elected to coordinate senior & junior teams. Facilitated cross-team engineering alignments, secured event milestones, and structured platform operations seamlessly to jury inspectors."
    }
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#070b13] bg-radial-gradient from-[#080d1e] to-[#04060b] text-[#e2e8f0] pb-16 font-sans relative">
      
      {/* Decorative starry backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none select-none"></div>

      {/* Decorative absolute lights */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-violet-600/5 blur-3xl rounded-full pointer-events-none select-none"></div>
      <div className="absolute bottom-1/4 right-10 w-[450px] h-[450px] bg-cyan-600/5 blur-3xl rounded-full pointer-events-none select-none"></div>

      {/* HEADER SECTION */}
      <header className="border-b border-slate-900 bg-[#070b13]/85 backdrop-blur-xl sticky top-0 z-40 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-violet-500 animate-pulse"></span>
            <div>
              <span className="font-display font-bold text-[#e2e8f0] text-sm tracking-wide block">DODAGUNTA JHANSHI</span>
              <span className="text-[10px] text-violet-400 font-mono font-medium tracking-wider uppercase block">Computer Science Portfolio</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Social Anchor Actions */}
            <a 
              href="https://github.com/JHANSHI-0605" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 rounded-lg transition-all"
              title="GitHub Profile"
            >
              <Github size={15} />
            </a>
            <a 
              href="https://www.linkedin.com/in/dodagunta-jhanshi-560b68307" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 rounded-lg transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin size={15} />
            </a>

            {/* Resume button modal trigger */}
            <button
              onClick={() => setShowResumeModal(true)}
              className="px-3.5 py-1.5 bg-violet-600/10 border border-violet-500/20 hover:bg-violet-600 hover:border-violet-600 text-violet-400 hover:text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-md shadow-violet-900/10"
            >
              <FileText size={13} />
              <span>Full Resume</span>
            </button>
          </div>

        </div>
      </header>

      {/* MAIN CONTAINER BOARD */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10">
        
        {/* Banner Area */}
        <div className="bg-gradient-to-r from-violet-950/20 via-indigo-950/10 to-transparent border border-violet-900/10 rounded-2xl p-6 mb-8 relative overflow-hidden select-none">
          <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none text-slate-400">
            <Flame size={240} />
          </div>
          
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-600/10 border border-violet-500/20 text-violet-400 text-xs rounded-full font-mono">
              <Sparkles size={12} className="animate-spin" />
              <span>B.Tech Computer Science and Engineering</span>
            </div>
            
            <h1 className="text-2xl md:text-4xl font-display font-semibold text-white tracking-tight leading-normal">
              Eager to turn academic knowledge into <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 underline decoration-cyan-500/30">real-world experience</span>.
            </h1>
            
            <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-xl">
              Curious, driven, and highly certified computer science engineering student with an interest in constructing practical Django banking applications, automated NLP diagnostic predictors, and graphical Tkinter architectures.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT SIDEBAR: PROFILE & AI CHAT (Grid 4 columns) */}
          <section className="lg:col-span-4 space-y-6">
            
            {/* Profile Badge Card */}
            <div className="bg-slate-900/40 border border-slate-850 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-4">
                <img 
                  src={avatarUrl} 
                  alt="Dodagunta Jhanshi" 
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-2xl border-2 border-violet-500/30 object-cover shadow-lg shadow-violet-500/10 flex-shrink-0"
                />
                
                <div>
                  <h2 className="text-lg font-display font-bold text-white leading-normal">Dodagunta Jhanshi</h2>
                  <span className="text-xs text-slate-400 block font-sans">Software Developer Student</span>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                    <span className="text-[10px] text-emerald-400 font-mono tracking-wide uppercase">Open to Internship</span>
                  </div>
                </div>
              </div>

              {/* Bio objectives */}
              <div className="pt-2 border-t border-slate-850/60 text-xs text-slate-400 leading-relaxed font-sans">
                Curious and driven B. Tech student with a strong interest in building practical applications using Python and web technologies. Eager to grow as a skilled software developer in a dynamic environment.
              </div>

              {/* Badges Grid metrics */}
              <div className="grid grid-cols-2 gap-2 pt-2 text-center text-xs font-mono">
                <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl">
                  <span className="text-[9px] text-slate-500 block uppercase">GPA Metric</span>
                  <span className="text-base font-bold text-violet-400 mt-1 block">8.96 / 10</span>
                </div>
                <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl">
                  <span className="text-[9px] text-slate-500 block uppercase">Azure Certified</span>
                  <span className="text-xs font-bold text-cyan-400 mt-1.5 block flex items-center justify-center gap-1">
                    <Award size={11} className="text-amber-500" /> Fund.
                  </span>
                </div>
              </div>

              {/* Direct Anchor triggers */}
              <div className="pt-2 space-y-2">
                <button
                  onClick={() => setShowResumeModal(true)}
                  className="w-full py-2 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-xs text-slate-300 font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                >
                  <FileText size={13} className="text-violet-400" />
                  <span>View Structured PDF Resume</span>
                </button>
              </div>
            </div>

          </section>

          {/* RIGHT CANVAS: LAB & DETAILED TIMELINES (Grid 8 columns) */}
          <section className="lg:col-span-8 space-y-8">
            
            {/* Laboratory Showcase centerpiece */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 select-none">
                <div className="p-1 bg-violet-600/15 text-violet-400 rounded-lg">
                  <BookOpen size={14} />
                </div>
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-400">Interactive Projects Laboratory</h3>
              </div>
              <p className="text-xs text-slate-500 leading-normal mb-3">
                Select an academic project below to trigger and play with a custom live interactive mockup simulator:
              </p>
              
              <ProjectLab />
            </div>

            {/* Skills grid section */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 select-none">
                <div className="p-1 bg-cyan-600/15 text-cyan-400 rounded-lg">
                  <Star size={14} />
                </div>
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-400">Technical Skills & Grids</h3>
              </div>
              
              <SkillsGrid />
            </div>

            {/* Academic timelines */}
            <div className="bg-slate-900/20 border border-slate-850 p-6 rounded-2xl">
              <EducationTimeline />
            </div>

            {/* Strengths & Leadership sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Leader timeline */}
              <div className="bg-slate-900/30 border border-slate-850 p-5 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 border-b border-slate-900 pb-2">
                  <Presentation size={14} className="text-amber-500" />
                  <span className="text-xs font-mono font-bold text-slate-300 uppercase">Leadership Highlights</span>
                </div>
                {LEADERSHIP_DATA.map((lead, i) => (
                  <div key={i} className="space-y-1.5">
                    <span className="px-1.5 py-0.5 bg-amber-500/15 border border-amber-500/20 text-amber-500 text-[9px] font-mono rounded font-bold uppercase">
                      {lead.title}
                    </span>
                    <p className="text-xs font-semibold text-slate-200 font-display mt-1">{lead.event}</p>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{lead.desc}</p>
                  </div>
                ))}
              </div>

              {/* Strengths lists */}
              <div className="bg-slate-900/30 border border-slate-850 p-5 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 border-b border-slate-900 pb-2">
                  <Users size={14} className="text-emerald-500" />
                  <span className="text-xs font-mono font-bold text-slate-300 uppercase">Strengths & Talents</span>
                </div>
                <div className="space-y-3">
                  {STRENGTHS_DATA.map((skill, num) => (
                    <div key={num} className="space-y-0.5">
                      <p className="text-xs font-semibold text-slate-100 flex items-center gap-1.5">
                        <CheckCircle2 size={12} className="text-emerald-400" />
                        {skill.title}
                      </p>
                      <p className="text-[10px] text-slate-400 leading-relaxed pl-4 font-sans">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Portal Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 select-none">
                <div className="p-1 bg-violet-600/15 text-violet-400 rounded-lg">
                  <Mail size={14} />
                </div>
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-400">Secure Consultation Port</h3>
              </div>
              
              <ContactForm />
            </div>

          </section>

        </div>
      </main>

      {/* FOOTER SECTION */}
      <footer className="mt-20 border-t border-slate-900 pt-8 select-none">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <p className="text-xs text-slate-500">
            © 2026 Dodagunta Jhanshi. Fabricated with modern React 19, Tailwind CSS v4, and Gemini 3.5 AI APIs.
          </p>
          <p className="text-[10px] text-slate-600 font-mono">
            Malla Reddy Engineering College (CSE Curriculum, 2023–2027)
          </p>
        </div>
      </footer>

      {/* FULL STRUCTURED CV MODAL / PRINT PREVIEW DRAWER */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 bg-[#04060b]/90 backdrop-blur-md overflow-y-auto flex items-start justify-center p-4">
          <div className="bg-[#0b101c] border border-slate-800 rounded-2xl max-w-4xl w-full my-6 overflow-hidden shadow-2xl relative animate-scaleUp">
            
            {/* Modal Controls toolbar */}
            <div className="bg-slate-900/90 border-b border-slate-850 px-5 py-3 sticky top-0 z-10 flex items-center justify-between select-none">
              <div className="flex items-center gap-2">
                <FileText size={15} className="text-violet-400" />
                <span className="text-xs font-mono text-slate-200 font-bold uppercase tracking-wider">Jhanshi's Official Resume Template</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                  title="Print this layout"
                >
                  <Printer size={13} />
                  <span>Print & Download PDF</span>
                </button>
                <button
                  onClick={() => setShowResumeModal(false)}
                  className="p-1.5 hover:bg-red-500/10 text-slate-400 hover:text-red-400 border border-slate-850 rounded-lg cursor-pointer transition-colors"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Actual Printable CV Area */}
            <div id="printable-area" className="p-8 sm:p-12 md:p-16 bg-white text-slate-900 overflow-y-auto max-h-[80vh] font-sans">
              
              <style>{`
                @media print {
                  body * {
                    visibility: hidden;
                  }
                  #printable-area, #printable-area * {
                    visibility: visible;
                  }
                  #printable-area {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                    padding: 0 !important;
                    margin: 0 !important;
                    background: white !important;
                    color: black !important;
                  }
                }
              `}</style>

              {/* CV Header */}
              <div className="text-center pb-6 border-b-2 border-slate-800">
                <h1 className="text-3xl font-bold font-sans tracking-wide text-slate-900 uppercase">Dodagunta Jhanshi</h1>
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-1.5 text-xs text-slate-600 mt-2.5 font-sans font-medium">
                  <span className="flex items-center gap-1">✉️ Jhanshi0605@gmail.com</span>
                  <span className="flex items-center gap-1">📞 +91-9390572963</span>
                  <a href="https://github.com/JHANSHI-0605" target="_blank" rel="noreferrer" className="hover:underline">🔗 github.com/JHANSHI-0605</a>
                  <a href="https://linkedin.com/in/dodagunta-jhanshi-560b68307" target="_blank" rel="noreferrer" className="hover:underline">🔗 linkedin.com/in/dodagunta-jhanshi-560b68307</a>
                </div>
              </div>

              {/* CV Objective */}
              <div className="mt-6">
                <h2 className="text-sm font-bold text-slate-900 font-mono tracking-widest border-b-2 border-slate-200 pb-1.5 uppercase">Professional Objective</h2>
                <p className="text-xs text-slate-700 leading-relaxed mt-2.5 font-sans">
                  Curious and driven B. Tech Computer Science student with a strong interest in building practical solutions using Python and web technologies. Eager to turn academic knowledge into real-world experience, continuously learn, and grow into a skilled software developer in a dynamic environment.
                </p>
              </div>

              {/* CV Projects */}
              <div className="mt-6 space-y-4">
                <h2 className="text-sm font-bold text-slate-900 font-mono tracking-widest border-b-2 border-slate-200 pb-1.5 uppercase">Projects</h2>
                
                {/* Proj 1 */}
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Neobank Web Application (Django, HTML, CSS)</h3>
                  <ul className="list-disc pl-5 text-xs text-slate-700 mt-1 space-y-1">
                    <li>Developed a web-based banking application with user authentication.</li>
                    <li>Integrated frontend and backend for account management features (authenticated session checking).</li>
                  </ul>
                </div>

                {/* Proj 2 */}
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Health AI Chatbot (NLP, HTML, CSS, JS)</h3>
                  <ul className="list-disc pl-5 text-xs text-slate-700 mt-1 space-y-1">
                    <li>Built an interactive health chatbot using HTML, CSS, and JavaScript to gather user symptoms and generate condition predictions.</li>
                    <li>Designed a rule-based diagnosis system that maps symptoms to possible illnesses with real-time conversational UI.</li>
                  </ul>
                </div>

                {/* Proj 3 */}
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Weather Dashboard (HTML, CSS, JavaScript)</h3>
                  <ul className="list-disc pl-5 text-xs text-slate-700 mt-1 space-y-1">
                    <li>Developed a weather application using API to fetch real-time data metrics.</li>
                    <li>Designed a responsive and user-friendly interface.</li>
                  </ul>
                </div>

                {/* Proj 4 */}
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase">No-Code Platform using Tkinter (Python)</h3>
                  <ul className="list-disc pl-5 text-xs text-slate-700 mt-1 space-y-1">
                    <li>Created a basic no-code platform using Tkinter GUI environment.</li>
                    <li>Enabled users to build simple applications without coding.</li>
                  </ul>
                </div>

                {/* Proj 5 */}
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase">Amazon Clone (HTML, CSS)</h3>
                  <ul className="list-disc pl-5 text-xs text-slate-700 mt-1 space-y-1">
                    <li>Developed a responsive clone of Amazon homepage catalog layout.</li>
                    <li>Replicated layout and design to understand real-world UI structure and grids.</li>
                  </ul>
                </div>
              </div>

              {/* CV Skills */}
              <div className="mt-6">
                <h2 className="text-sm font-bold text-slate-900 font-mono tracking-widest border-b-2 border-slate-200 pb-1.5 uppercase">Skills</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-700 mt-2.5 font-sans">
                  <p><span className="font-bold">Languages:</span> Python, Java</p>
                  <p><span className="font-bold">Frontend:</span> HTML, CSS, JavaScript</p>
                  <p><span className="font-bold">Backend:</span> Django, REST APIs</p>
                  <p><span className="font-bold">AI Concepts:</span> Natural Language Processing (NLP), CNNs</p>
                  <p><span className="font-bold">Tools:</span> GitHub, VS Code Studio</p>
                  <p><span className="font-bold">SQL:</span> MySQL, Relational querying</p>
                </div>
              </div>

              {/* CV Education */}
              <div className="mt-6 space-y-3">
                <h2 className="text-sm font-bold text-slate-900 font-mono tracking-widest border-b-2 border-slate-200 pb-1.5 uppercase">Education</h2>
                
                <div className="flex justify-between items-start text-xs text-slate-700 font-sans">
                  <div>
                    <h3 className="font-bold text-slate-900">Malla Reddy Engineering College</h3>
                    <p>B.Tech in Computer Science and Engineering (2023 – 2027)</p>
                  </div>
                  <span className="font-bold">CGPA: 8.96 / 10</span>
                </div>

                <div className="flex justify-between items-start text-xs text-slate-700 font-sans">
                  <div>
                    <h3 className="font-bold text-slate-900">Narayana Junior College</h3>
                    <p>Senior Secondary (Intermediate) (2021 – 2023)</p>
                  </div>
                  <span className="font-bold">Percentage: 94.7%</span>
                </div>

                <div className="flex justify-between items-start text-xs text-slate-700 font-sans">
                  <div>
                    <h3 className="font-bold text-slate-900">Narayana Concept School</h3>
                    <p>Secondary School Education (2021)</p>
                  </div>
                  <span className="font-bold">CGPA: 10.0 / 10</span>
                </div>
              </div>

              {/* CV Strengths */}
              <div className="mt-6">
                <h2 className="text-sm font-bold text-slate-900 font-mono tracking-widest border-b-2 border-slate-200 pb-1.5 uppercase">Strengths</h2>
                <ul className="list-disc pl-5 text-xs text-slate-700 mt-2 space-y-1">
                  <li>Strong verbal communication skills.</li>
                  <li>Ability to explain concepts clearly and effectively.</li>
                  <li>Good teamwork and collaboration skills.</li>
                </ul>
              </div>

              {/* CV Leadership */}
              <div className="mt-6">
                <h2 className="text-sm font-bold text-slate-900 font-mono tracking-widest border-b-2 border-slate-200 pb-1.5 uppercase">Leadership Experience</h2>
                <ul className="list-disc pl-5 text-xs text-slate-700 mt-2 space-y-1">
                  <li>Coordinated junior team activities during Vishesh, a central-level technical event.</li>
                  <li>Facilitated team communication and ensured smooth event execution.</li>
                </ul>
              </div>

              {/* CV Certificates */}
              <div className="mt-6">
                <h2 className="text-sm font-bold text-slate-900 font-mono tracking-widest border-b-2 border-slate-200 pb-1.5 uppercase">Certificates</h2>
                <ul className="list-disc pl-5 text-xs text-slate-700 mt-2 space-y-1">
                  <li>Earned <span className="font-bold">Microsoft Azure AI Fundamentals Certification</span>, demonstrating knowledge of AI concepts and cloud services.</li>
                  <li>Participated in <span className="font-bold">Inter-College Project Expo (Vishesh)</span>, presenting a No-Code Platform project.</li>
                </ul>
              </div>

              {/* CV Hobbies */}
              <div className="mt-6">
                <h2 className="text-sm font-bold text-slate-900 font-mono tracking-widest border-b-2 border-slate-200 pb-1.5 uppercase">Hobbies</h2>
                <ul className="list-disc pl-5 text-xs text-slate-700 mt-2 space-y-1">
                  <li>Listening to music</li>
                  <li>Walking</li>
                </ul>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
