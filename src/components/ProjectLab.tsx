/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CreditCard, Shield, HeartPulse, CloudSun, Eye, ArrowRight, CheckCircle2,
  Code2, Laptop, Search, ShoppingBag, Plus, RefreshCw, Smartphone, Copy, Check
} from 'lucide-react';
import { motion } from 'motion/react';

// Data definitions
const PROJECTS = [
  {
    id: 'neobank',
    title: 'Neobank Web Application',
    badge: 'Django & SQL Backend',
    tech: ['Django', 'Python', 'HTML5', 'CSS3', 'MySQL'],
    description: 'A professional-grade secure web banking interface facilitating mock authenticated services, transfer operations, and persistent state calculations.',
  },
  {
    id: 'health-chatbot',
    title: 'Health AI Chatbot',
    badge: 'NLP & Rule-Based AI',
    tech: ['Natural Language Processing', 'JavaScript', 'HTML5', 'CSS3'],
    description: 'An interactive clinical screening tool that parses natural language symptoms and applies structural rule mappings to generate preliminary condition prognosis.',
  },
  {
    id: 'weather',
    title: 'Weather Forecasting Dashboard',
    badge: 'Real-Time APIs',
    tech: ['REST APIs', 'JavaScript', 'Tailwind CSS', 'Responsive Grid'],
    description: 'A meteorological analytics terminal that retrieves weather coordinates to present multi-day climate metrics, humidity dials, and UV metrics.',
  },
  {
    id: 'nocode',
    title: 'No-Code Canvas Builder',
    badge: 'Desktop GUI System',
    tech: ['Python', 'Tkinter GUI', 'Visual Programming', 'Code Generation'],
    description: 'A visual software workspace built using Python desktop components, allowing modular widget composition and automatic Python code generation.',
  },
  {
    id: 'amazon-clone',
    title: 'E-Commerce Interface Clone',
    badge: 'Modern Web UI',
    tech: ['HTML5', 'CSS3 Grid', 'Responsive Layout', 'UX/UI Alignment'],
    description: 'A pixel-perfect responsive clone replica of the e-commerce titan catalog, optimizing heavy media loadouts and high-fidelity layouts.',
  }
];

// Symptom prediction maps
const SYMPTOMS_MAP = [
  {
    keywords: ['fever', 'cough', 'cold', 'sore throat'],
    illness: 'Seasonal Influenza / Viral Syndrome',
    probability: 'High Probability',
    remedy: 'Sufficient thermal rest, hydration, standard multi-vitamins, and monitoring temperature levels.',
  },
  {
    keywords: ['headache', 'fatigue', 'eye', 'screen', 'tired'],
    illness: 'Digital Eye Strain & Tension Headache',
    probability: 'Medium Probability',
    remedy: 'Practice the 20-20-20 rule (look 20 feet away for 20 seconds every 20 minutes), lower monitor glare, ensure comfortable posture.',
  },
  {
    keywords: ['stomach', 'pain', 'nausea', 'vomit', 'food'],
    illness: 'Acute Gastroenteritis / Mild Food Colic',
    probability: 'Medium Probability',
    remedy: 'Consume mild electrolytes, favor soft foods (rice, bananas), avoid lipid-heavy meals, rest extensively.',
  },
  {
    keywords: ['chest', 'breath', 'shortness', 'coughing', 'wheez'],
    illness: 'Bronchial Irritation / Potential Allergy',
    probability: 'Requires Advice',
    remedy: 'Avoid dust or cold dry currents, consume warm honey-infused fluids, consult medical professional if breathlessness worsens.',
  }
];

export default function ProjectLab() {
  const [activeProject, setActiveProject] = useState('health-chatbot');
  
  // States for Neobank Simulator
  const [checkingBal, setCheckingBal] = useState(12850.50);
  const [savingsBal, setSavingsBal] = useState(45000.00);
  const [neobankAmount, setNeobankAmount] = useState('');
  const [neobankAuth, setNeobankAuth] = useState(true);
  const [neobankLog, setNeobankLog] = useState<Array<{type: string, amount: number, date: string, desc: string}>>([
    { type: 'DEPOSIT', amount: 3200.00, date: '10:14 AM', desc: 'Payroll Account Direct Inflow' },
    { type: 'TRANSFER', amount: 450.00, date: 'Yesterday', desc: 'Transferred to High Yield Savings' },
    { type: 'PAYMENT', amount: 120.00, date: 'Jun 19', desc: 'Consumable Bill Settlement' }
  ]);
  const [transferTarget, setTransferTarget] = useState('savings');

  // States for Health Chatbot Simulator
  const [symptomInput, setSymptomInput] = useState('');
  const [healthResult, setHealthResult] = useState<any>(null);

  // States for Weather Simulator
  const [weatherCity, setWeatherCity] = useState('Hyderabad');
  const [weatherUnits, setWeatherUnits] = useState('celsius');
  const weatherData: Record<string, any> = {
    Hyderabad: { temp: 34, conditions: 'Sunny with Clear Skies', humidity: '42%', uv: 'Extreme (9/10)', wind: '12 km/h' },
    Seattle: { temp: 16, conditions: 'Overcast & Light Drizzle', humidity: '88%', uv: 'Low (2/10)', wind: '18 km/h' },
    London: { temp: 19, conditions: 'Partly Cloudy', humidity: '64%', uv: 'Moderate (4/10)', wind: '15 km/h' },
    Bengaluru: { temp: 28, conditions: 'Scattered Rain Showers', humidity: '70%', uv: 'High (6/10)', wind: '16 km/h' }
  };

  // States for No Code Canvas Builder
  const [canvasElements, setCanvasElements] = useState<string[]>(['header', 'input']);
  const [codeCopied, setCodeCopied] = useState(false);

  // States for Amazon Clone Simulator
  const [amazonSearch, setAmazonSearch] = useState('');
  const [amazonCart, setAmazonCart] = useState(0);
  const amazonProducts = [
    { id: 1, name: 'Developer Wireless Mech Keyboard', category: 'electronics', price: '$89.99', rating: '4.8 ★' },
    { id: 2, name: 'Ultra-Comfort Mesh Office Chair', category: 'furniture', price: '$149.00', rating: '4.7 ★' },
    { id: 3, name: 'Noise-Cancelling Studio Headphones', category: 'electronics', price: '$120.50', rating: '4.9 ★' },
    { id: 4, name: 'Minimalist Matte Dual-Monitor Arm', category: 'desk-accessories', price: '$42.99', rating: '4.5 ★' }
  ];

  // Helper handling neobank transactions
  const executeTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(neobankAmount);
    if (isNaN(amt) || amt <= 0) return;

    if (transferTarget === 'savings') {
      if (checkingBal < amt) {
        alert("Insufficient balance in Checking Account.");
        return;
      }
      setCheckingBal(prev => prev - amt);
      setSavingsBal(prev => prev + amt);
      setNeobankLog(prev => [
        { type: 'TRANSFER', amount: amt, date: 'Just now', desc: 'Secure transfer to Savings' },
        ...prev
      ]);
    } else {
      if (savingsBal < amt) {
        alert("Insufficient balance in Savings Account.");
        return;
      }
      setSavingsBal(prev => prev - amt);
      setCheckingBal(prev => prev + amt);
      setNeobankLog(prev => [
        { type: 'TRANSFER', amount: amt, date: 'Just now', desc: 'Funds pulled to Checking' },
        ...prev
      ]);
    }
    setNeobankAmount('');
  };

  // Helper running clinical rule evaluation
  const runDiagnosis = (symptomString: string) => {
    if (!symptomString.trim()) return;
    const cleanStr = symptomString.toLowerCase();
    
    // Scan keyword list
    let matchedOption = null;
    for (const option of SYMPTOMS_MAP) {
      const matchTimes = option.keywords.filter(keyword => cleanStr.includes(keyword)).length;
      if (matchTimes > 0) {
        matchedOption = option;
        break;
      }
    }

    if (matchedOption) {
      setHealthResult(matchedOption);
    } else {
      setHealthResult({
        illness: 'General Symptom Discomfort',
        probability: 'Evaluation Indeterminate',
        remedy: 'Our NLP parser reports basic system fatigue. Avoid strenuous activities, rest, drink warm fluids, and consult a professional if symptoms continue.'
      });
    }
  };

  // Helper generating tkinter code
  const getTkinterCode = () => {
    let structure = "";
    canvasElements.forEach((el, idx) => {
      if (el === 'header') {
        structure += `        self.label = tk.Label(root, text="Dodagunta Jhanshi Mini Canvas", font=("Helvetica", 14, "bold"), fg="#8b5cf6")\n        self.label.pack(pady=10)\n`;
      } else if (el === 'input') {
        structure += `        self.entry = tk.Entry(root, width=30, font=("Helvetica", 11))\n        self.entry.pack(pady=8)\n        self.entry.insert(0, "Enter diagnostic query...")\n`;
      } else if (el === 'button') {
        structure += `        self.btn = tk.Button(root, text="Execute Predictor", bg="#06b6d4", fg="white", command=self.on_click)\n        self.btn.pack(pady=8)\n`;
      } else if (el === 'image') {
        structure += `        self.canvas_img = tk.Canvas(root, width=200, height=100, bg="#1e293b", highlightthickness=0)\n        self.canvas_img.pack(pady=8)\n`;
      }
    });

    return `import tkinter as tk
from tkinter import messagebox

class InteractiveNoCodeApp:
    def __init__(self, root):
        root.title("Jhanshi Client Sandbox")
        root.geometry("380x300")
        root.configure(bg="#0b0f19")
        
${structure}
    def on_click(self):
        messagebox.showinfo("Action Completed", "Tkinter Visual Block Executed Successfully!")

if __name__ == "__main__":
    app_root = tk.Tk()
    app = InteractiveNoCodeApp(app_root)
    app_root.mainloop()`;
  };

  const copyCode = () => {
    navigator.clipboard.writeText(getTkinterCode());
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Tab Selectors */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-slate-800/60">
        {PROJECTS.map((proj) => (
          <button
            key={proj.id}
            onClick={() => setActiveProject(proj.id)}
            className={`px-4 py-2.5 rounded-xl cursor-pointer text-xs font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
              activeProject === proj.id 
                ? 'bg-violet-600 font-semibold text-white shadow-lg shadow-violet-900/35' 
                : 'bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
            }`}
          >
            {proj.id === 'neobank' && <CreditCard size={13} />}
            {proj.id === 'health-chatbot' && <HeartPulse size={13} />}
            {proj.id === 'weather' && <CloudSun size={13} />}
            {proj.id === 'nocode' && <Laptop size={13} />}
            {proj.id === 'amazon-clone' && <ShoppingBag size={13} />}
            {proj.title}
          </button>
        ))}
      </div>

      {/* Main Sandbox Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
        
        {/* Left pane: Details and Technologies */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <span className="px-2.5 py-1 bg-violet-600/15 border border-violet-500/25 text-violet-400 text-[10px] font-mono rounded-full font-bold uppercase tracking-wider">
              {PROJECTS.find(p => p.id === activeProject)?.badge}
            </span>
            <h3 className="text-xl font-display font-semibold mt-2.5 text-white">
              {PROJECTS.find(p => p.id === activeProject)?.title}
            </h3>
          </div>
          
          <p className="text-xs text-slate-400 leading-relaxed">
            {PROJECTS.find(p => p.id === activeProject)?.description}
          </p>

          <div className="space-y-2">
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">System Stack</span>
            <div className="flex flex-wrap gap-1.5">
              {PROJECTS.find(p => p.id === activeProject)?.tech.map((t, idx) => (
                <span key={idx} className="px-2 py-0.5 bg-slate-800 border border-slate-700/50 text-[10px] text-slate-300 font-mono rounded">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="p-3.5 bg-slate-950/40 border border-slate-900 rounded-xl space-y-1.5">
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Developer Insights</span>
            <p className="text-[11px] text-slate-400 leading-normal">
              {activeProject === 'neobank' && "Features modular class architectures for financial queries, ensuring clear isolation of transactions."}
              {activeProject === 'health-chatbot' && "Applies rapid symptom string tokenization and matches high-affinity concepts against local symptom weights."}
              {activeProject === 'weather' && "Crafted fully responsive telemetry gauges that transition beautifully across screens while fetching asynchronous APIs."}
              {activeProject === 'nocode' && "Decouples the logic of visual widgets from the Python Tkinter geometry manager, compiling cleanly on-the-fly."}
              {activeProject === 'amazon-clone' && "Meticulously optimized media loading using modern responsive layout structures & custom padding blocks."}
            </p>
          </div>
        </div>

        {/* Right pane: INTERACTIVE MOCK SIMULATOR PLAYGROUND */}
        <div className="lg:col-span-7 bg-[#0b0f19] border border-cyan-500/10 rounded-xl p-5 shadow-inner">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5 select-none uppercase tracking-wider">
              {activeProject !== 'neobank' && (
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
              )}
              {activeProject === 'neobank' ? 'Relational Schema & Models Blueprint' : 'Live Interactive Sandbox'}
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {activeProject === 'neobank' ? 'Django Backend Architecture' : 'Simulators Client Area'}
            </span>
          </div>

          {/* SIMULATOR 1: NEOBANK */}
          {activeProject === 'neobank' && (
            <div className="space-y-4 font-sans text-xs">
              <p className="text-slate-400 text-[11px] leading-relaxed">
                The Neobank django-powered system executes secure transaction routing, auth filters, and standard SQL ledger pipelines backended by MySQL database tables.
              </p>

              {/* Django Model Blueprints */}
              <div className="space-y-3">
                <span className="text-[9px] text-[#8b5cf6] font-mono uppercase tracking-wider block">Database Table Schema Blueprint</span>
                
                {/* User Model Table */}
                <div className="bg-slate-950/90 border border-slate-850 p-3 rounded-xl divide-y divide-slate-900/60">
                  <div className="flex items-center justify-between pb-1.5">
                    <span className="font-mono font-bold text-slate-200">models.Model &rarr; auth_user</span>
                    <span className="text-[9px] text-emerald-400 font-mono uppercase">Primary Table</span>
                  </div>
                  <div className="pt-2 grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-400">
                    <div>
                      <span className="text-slate-500 font-bold block">Field</span>
                      <p className="text-slate-300 mt-0.5">id</p>
                      <p className="text-slate-300 mt-0.5">username</p>
                      <p className="text-slate-300 mt-0.5">password_hash</p>
                    </div>
                    <div>
                      <span className="text-slate-500 font-bold block">Type</span>
                      <p className="text-cyan-400 mt-0.5">AutoField</p>
                      <p className="text-cyan-400 mt-0.5">CharField</p>
                      <p className="text-cyan-400 mt-0.5">CharField</p>
                    </div>
                    <div>
                      <span className="text-slate-500 font-bold block">Key</span>
                      <p className="text-amber-500 mt-0.5">PK, Unique</p>
                      <p className="text-slate-500 mt-0.5">Unique (150 chars)</p>
                      <p className="text-slate-500 mt-0.5">Bcrypt Hash</p>
                    </div>
                  </div>
                </div>

                {/* Account Model Table */}
                <div className="bg-slate-950/90 border border-slate-850 p-3 rounded-xl divide-y divide-slate-900/60">
                  <div className="flex items-center justify-between pb-1.5">
                    <span className="font-mono font-bold text-slate-200">models.Model &rarr; neobank_accounts</span>
                    <span className="text-[9px] text-[#8b5cf6] font-mono uppercase font-bold">Relational</span>
                  </div>
                  <div className="pt-2 grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-400">
                    <div>
                      <span className="text-slate-500 font-bold block">Field</span>
                      <p className="text-slate-300 mt-0.5">id</p>
                      <p className="text-slate-300 mt-0.5">user_id</p>
                      <p className="text-slate-300 mt-0.5">checking_balance</p>
                      <p className="text-slate-300 mt-0.5">savings_balance</p>
                    </div>
                    <div>
                      <span className="text-slate-500 font-bold block">Type</span>
                      <p className="text-cyan-400 mt-0.5">AutoField</p>
                      <p className="text-cyan-400 mt-0.5">ForeignKey</p>
                      <p className="text-cyan-400 mt-0.5">DecimalField</p>
                      <p className="text-cyan-400 mt-0.5">DecimalField</p>
                    </div>
                    <div>
                      <span className="text-slate-500 font-bold block">Key</span>
                      <p className="text-amber-500 mt-0.5">PK</p>
                      <p className="text-emerald-400 mt-0.5">FK &rarr; auth_user.id</p>
                      <p className="text-slate-500 mt-0.5">Max digits 12</p>
                      <p className="text-slate-500 mt-0.5">Max digits 12</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Django MVC architecture tags */}
              <div className="bg-slate-950 border border-violet-950/20 p-3 rounded-xl flex items-center gap-3">
                <div className="p-1.5 bg-violet-600/10 text-violet-400 rounded-lg font-mono font-bold text-xs select-none">
                  MTV
                </div>
                <div>
                  <span className="text-[9px] text-[#8b5cf6] font-mono uppercase block">Template Paradigm Structure</span>
                  <p className="text-[10px] text-slate-400 font-sans leading-normal">
                    Model queries map MySQL entries, Views inspect state, and CSRF token protocols authenticate forms.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SIMULATOR 2: HEALTH AI CHATBOT */}
          {activeProject === 'health-chatbot' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400 font-sans leading-normal">
                Type symptoms below or select quick tokens to trigger the rule-mapping diagnostic predictor:
              </p>

              {/* Quick tokens */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: '🌡️ High Fever & Sore Throat', query: 'I have had a sharp fever and high cold for 3 days with a sore throat.' },
                  { label: '💻 Headache & Extreme Tiredness', query: 'Staring at code is causing bad headaches, fatigues and dry eye strains' },
                  { label: '🍕 Stomach ache & vomiting', query: 'Severe abdominal stomach pain and continuous sickness with lunch food allergy' },
                  { label: '💨 Coughing & Shortness of breath', query: 'Suffering with dry coughing fits, light allergy wheezing, and shallow breathing' }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSymptomInput(item.query);
                      runDiagnosis(item.query);
                    }}
                    className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 hover:text-cyan-300 hover:border-cyan-500/30 rounded-lg transition-all cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="flex gap-2">
                <input
                  value={symptomInput}
                  onChange={(e) => setSymptomInput(e.target.value)}
                  placeholder="Type symptoms e.g. cough, fever, headache, body ache..."
                  className="flex-grow bg-slate-950 text-slate-100 hover:bg-slate-950/80 focus:bg-slate-950 border border-slate-800 focus:border-cyan-600/70 focus:outline-none rounded-xl px-3.5 py-2.5 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => runDiagnosis(symptomInput)}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-700 hover:to-indigo-700 font-semibold text-white rounded-xl text-xs flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
                >
                  Predict
                </button>
              </div>

              {/* Evaluation Results */}
              {healthResult && (
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2.5 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                    <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Prediction Output Details</span>
                    <span className="px-2 py-0.5 bg-cyan-950 border border-cyan-800/30 text-[9px] text-cyan-400 rounded-md font-mono font-bold">
                      {healthResult.probability}
                    </span>
                  </div>

                  <div>
                    <span className="text-[9px] text-slate-500 font-mono block uppercase">Matched Illness Hypothesis</span>
                    <p className="text-sm font-semibold text-slate-100 mt-0.5 flex items-center gap-1.5">
                      <HeartPulse size={14} className="text-red-400" />
                      {healthResult.illness}
                    </p>
                  </div>

                  <div>
                    <span className="text-[9px] text-slate-500 font-mono block uppercase">Remedial Directives</span>
                    <p className="text-xs text-slate-300 leading-relaxed mt-0.5">
                      {healthResult.remedy}
                    </p>
                  </div>

                  <div className="p-2 border border-yellow-500/10 bg-yellow-500/5 rounded-lg text-[9px] text-yellow-300/80 font-sans leading-normal">
                    ⚠️ DISCLAIMER: This is a simulated student NLP preview built for portfolio display. It is not a clinical medical diagnosis.
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SIMULATOR 3: WEATHER DASHBOARD */}
          {activeProject === 'weather' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-200">Meteorological Dial Station</span>
                <div className="flex bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                  <button
                    onClick={() => setWeatherUnits('celsius')}
                    className={`px-2 py-0.5 text-[9px] rounded cursor-pointer ${
                      weatherUnits === 'celsius' ? 'bg-violet-600 text-white font-bold' : 'text-slate-400'
                    }`}
                  >
                    °C (Metric)
                  </button>
                  <button
                    onClick={() => setWeatherUnits('fahrenheit')}
                    className={`px-2 py-0.5 text-[9px] rounded cursor-pointer ${
                      weatherUnits === 'fahrenheit' ? 'bg-violet-600 text-white font-bold' : 'text-slate-400'
                    }`}
                  >
                    °F (Imperial)
                  </button>
                </div>
              </div>

              {/* Station select trigger buttons */}
              <div className="grid grid-cols-4 gap-1.5">
                {Object.keys(weatherData).map((city) => (
                  <button
                    key={city}
                    onClick={() => setWeatherCity(city)}
                    className={`py-2 text-[11px] font-medium rounded-lg border cursor-pointer transition-all ${
                      weatherCity === city 
                        ? 'bg-slate-900 border-violet-500/40 text-violet-300 font-semibold' 
                        : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>

              {/* Live values */}
              <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="text-center md:border-r border-slate-950 p-2">
                  <span className="text-[9px] text-slate-500 font-mono uppercase block">Real-time Temp</span>
                  <div className="text-3xl font-mono font-bold text-white mt-1.5">
                    {weatherUnits === 'celsius' 
                      ? `${weatherData[weatherCity].temp}°C` 
                      : `${Math.round((weatherData[weatherCity].temp * 9/5) + 32)}°F`
                    }
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 block">{weatherData[weatherCity].conditions}</span>
                </div>

                <div className="text-center md:border-r border-slate-950 p-2">
                  <span className="text-[9px] text-slate-500 font-mono uppercase block">Humidity Dial</span>
                  <div className="text-xl font-mono font-semibold text-cyan-400 mt-2">
                    {weatherData[weatherCity].humidity}
                  </div>
                  <div className="w-16 h-1.5 bg-slate-900 rounded-full mx-auto mt-2 overflow-hidden">
                    <div 
                      className="bg-cyan-400 h-full transition-all duration-500" 
                      style={{ width: weatherData[weatherCity].humidity }}
                    ></div>
                  </div>
                </div>

                <div className="text-center p-2">
                  <span className="text-[9px] text-slate-500 font-mono uppercase block">Solar UV Levels</span>
                  <div className="text-xl font-mono font-semibold text-amber-400 mt-2">
                    {weatherData[weatherCity].uv.split(' ')[0]}
                  </div>
                  <span className="text-[9px] text-slate-500 mt-2 block">{weatherData[weatherCity].uv.split(' ')[1] || 'Average'}</span>
                </div>
              </div>

              <div className="p-2.5 bg-slate-900/30 border border-slate-800/60 rounded-xl text-[10px] text-slate-400 font-mono flex items-center gap-2">
                <CloudSun size={14} className="text-violet-400 flex-shrink-0" />
                <span>Station coordinates matched successfully. Auto-sync occurs every 15 minutes.</span>
              </div>
            </div>
          )}

          {/* SIMULATOR 4: NO CODE CANVAS BUILDER */}
          {activeProject === 'nocode' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-200">Assemble Tkinter Block Workspace</span>
                <button
                  onClick={() => setCanvasElements(['header', 'input'])}
                  className="text-[10px] text-slate-500 hover:text-slate-300 font-mono flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw size={10} /> Reset
                </button>
              </div>

              {/* Block assembler buttons */}
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { type: 'header', label: '+ Label Title' },
                  { type: 'input', label: '+ Text Entry' },
                  { type: 'button', label: '+ Submit Button' },
                  { type: 'image', label: '+ Image Box' }
                ].map((item) => (
                  <button
                    key={item.type}
                    onClick={() => {
                      if (canvasElements.length >= 6) {
                        alert("Canvas boundary limit reached (Max 6 blocks).");
                        return;
                      }
                      setCanvasElements(prev => [...prev, item.type]);
                    }}
                    className="py-1.5 bg-slate-950 border border-slate-850 hover:border-violet-500/30 hover:text-violet-400 text-[10px] text-slate-400 rounded-lg cursor-pointer transition-all"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Two Column Layout: Visual Simulator & Code Output */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Visual canvas */}
                <div className="border border-slate-800 rounded-xl p-3 bg-slate-950 min-h-[160px] flex flex-col items-center justify-center space-y-2 relative">
                  <span className="absolute left-2.5 top-2 text-[8px] text-slate-600 font-mono uppercase tracking-widest">Live Visual GUI Preview</span>
                  {canvasElements.length === 0 ? (
                    <span className="text-[10px] text-slate-600">Drag components above to visualize desktop grid...</span>
                  ) : (
                    canvasElements.map((el, i) => (
                      <div key={i} className="w-full text-center py-1">
                        {el === 'header' && (
                          <span className="text-xs font-bold text-violet-400 select-none">Dodagunta Jhanshi Mini Canvas</span>
                        )}
                        {el === 'input' && (
                          <input 
                            readOnly 
                            placeholder="Enter diagnostic query..." 
                            className="w-[80%] mx-auto bg-slate-900 border border-slate-800 rounded text-[9px] px-2 py-1 select-none pointer-events-none text-slate-400 text-center" 
                          />
                        )}
                        {el === 'button' && (
                          <button 
                            type="button" 
                            className="px-3 py-1 bg-cyan-600 text-white rounded text-[9.5px] select-none pointer-events-none font-semibold active:scale-95"
                          >
                            Execute Predictor
                          </button>
                        )}
                        {el === 'image' && (
                          <div className="w-[85%] h-10 border border-slate-800 bg-slate-900/60 rounded flex items-center justify-center text-[8px] font-mono text-slate-600 mx-auto select-none">
                            [Tkinter Raw Canvas Grid Plot]
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>

                {/* Code Terminal */}
                <div className="border border-slate-850 rounded-xl bg-slate-950/70 p-3 min-h-[160px] relative flex flex-col font-mono text-[9.5px] text-slate-400 leading-normal">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-1.5 mb-2 select-none">
                    <span className="text-[8px] text-slate-600 uppercase tracking-widest">Compiled Python Code</span>
                    <button
                      onClick={copyCode}
                      className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded transition-colors flex items-center gap-1 cursor-pointer"
                      title="Copy Python Code"
                    >
                      {codeCopied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                      <span>{codeCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto max-h-[120px] select-all scrollbar-thin">
                    <pre className="text-emerald-500/95 font-semibold">
                      {getTkinterCode()}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SIMULATOR 5: AMAZON CLONE */}
          {activeProject === 'amazon-clone' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-slate-950 px-3 py-2 rounded-xl border border-slate-900">
                <div className="flex items-center gap-2 flex-grow max-w-md">
                  <span className="text-xs font-bold text-amber-500 font-display">amazon</span>
                  <div className="relative flex-grow">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500">
                      <Search size={10} />
                    </span>
                    <input
                      value={amazonSearch}
                      onChange={(e) => setAmazonSearch(e.target.value)}
                      placeholder="Search mock keyboard, chair, accessories..."
                      className="w-full bg-slate-900 border border-slate-800 focus:outline-none focus:border-amber-500 rounded text-[10px] pl-6 pr-2 py-1 text-slate-300 font-mono"
                    />
                  </div>
                </div>
                
                <div className="flex items-center gap-1 ml-2 font-mono text-[10px] text-slate-300">
                  <ShoppingBag size={11} className="text-amber-500" /> Cart: <span className="font-bold text-amber-500">{amazonCart}</span>
                </div>
              </div>

              {/* Simulated catalog grid */}
              <div className="grid grid-cols-2 gap-3 max-h-[160px] overflow-y-auto pr-1">
                {amazonProducts
                  .filter(p => !amazonSearch || p.name.toLowerCase().includes(amazonSearch.toLowerCase()))
                  .map((product) => (
                    <div key={product.id} className="bg-slate-950 p-2.5 rounded-xl border border-slate-900 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start text-[8.5px] font-mono text-slate-500">
                          <span>{product.category.toUpperCase()}</span>
                          <span className="text-amber-500">{product.rating}</span>
                        </div>
                        <p className="text-xs font-medium text-slate-200 mt-1 leading-tight line-clamp-1">{product.name}</p>
                      </div>

                      <div className="flex justify-between items-center mt-3 border-t border-slate-900/50 pt-2">
                        <span className="font-mono text-xs text-white font-bold">{product.price}</span>
                        <button
                          onClick={() => setAmazonCart(prev => prev + 1)}
                          className="p-1 bg-amber-500 hover:bg-amber-600 hover:text-black rounded text-[9px] font-mono font-bold flex items-center gap-0.5 cursor-pointer text-slate-950 transition-all active:scale-90"
                        >
                          <Plus size={9} /> Add
                        </button>
                      </div>
                    </div>
                  ))}
              </div>

              <div className="p-2 border border-slate-900 bg-slate-950 rounded-xl text-[10px] text-slate-500 font-mono text-center">
                🛒 Interactive mock storefront showing catalog searches and grid components mapping.
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
