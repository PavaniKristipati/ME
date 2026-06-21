/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Sparkles, Loader2 } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSending, setIsSending] = useState(false);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);
    setSuccessBanner(null);

    // Initial simple validations
    if (!formData.name || !formData.email || !formData.message) {
      setErrorBanner("Please fill out all required parameters.");
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit request.");
      }

      setSuccessBanner(result.message || "Thank you! Your message was recorded.");
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      console.error(err);
      setErrorBanner(err.message || "Something went wrong submitting contact parameters. Please email directly Jhanshi0605@gmail.com");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#0f172a]/30 border border-slate-800 rounded-2xl p-6 relative">
      
      {/* Visual background details */}
      <div className="absolute top-0 right-1/3 w-24 h-24 bg-violet-600/5 blur-3xl rounded-full pointer-events-none select-none"></div>

      {/* Info Cards */}
      <div className="md:col-span-5 space-y-4">
        <div>
          <span className="text-[10px] text-violet-400 font-mono uppercase tracking-wider block">Get In Touch</span>
          <h4 className="text-xl font-display font-semibold mt-1 text-white">Contact Information</h4>
          <p className="text-xs text-slate-400 leading-relaxed mt-2 p-1">
            Don't hesitate to reach out! I am seeking professional software engineering internships where I can apply Python, Django, SQL, and robust frontend design systems.
          </p>
        </div>

        <div className="space-y-3.5 pt-2">
          {/* Email */}
          <div className="flex items-center gap-3 bg-slate-900/60 border border-slate-850 p-3 rounded-xl hover:border-slate-800 transition-all select-all">
            <div className="p-2 bg-violet-600/10 text-violet-400 rounded-lg">
              <Mail size={14} />
            </div>
            <div>
              <span className="text-[9px] text-slate-500 font-mono uppercase block">Email Coordinator</span>
              <a href="mailto:Jhanshi0605@gmail.com" className="text-xs text-slate-200 hover:text-violet-300 font-semibold font-mono transition-colors">
                Jhanshi0605@gmail.com
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 bg-slate-900/60 border border-slate-850 p-3 rounded-xl select-none">
            <div className="p-2 bg-emerald-600/10 text-emerald-400 rounded-lg">
              <MapPin size={14} />
            </div>
            <div>
              <span className="text-[9px] text-slate-500 font-mono uppercase block">Campus Location</span>
              <p className="text-xs text-slate-200 font-medium font-sans">
                Hyderabad, Telangana, India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Actual Form Panel */}
      <form onSubmit={handleSubmit} className="md:col-span-7 space-y-3 bg-slate-950/25 border border-slate-900 p-5 rounded-xl">
        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-1">Submit Message Gateway</span>

        {/* Banners */}
        {successBanner && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 size={14} className="flex-shrink-0" />
            <span>{successBanner}</span>
          </div>
        )}

        {errorBanner && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle size={14} className="flex-shrink-0" />
            <span>{errorBanner}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[9px] text-slate-500 font-mono uppercase">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="e.g. Recruiters"
              className="w-full bg-slate-950 text-slate-100 hover:bg-slate-950/80 focus:bg-slate-900 border border-slate-850 focus:border-violet-600/70 focus:outline-none rounded-lg px-3 py-2 text-xs"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] text-slate-500 font-mono uppercase">Email Address *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="e.g. recruiter@company.com"
              className="w-full bg-slate-950 text-slate-100 hover:bg-slate-950/80 focus:bg-slate-900 border border-slate-850 focus:border-violet-600/70 focus:outline-none rounded-lg px-3 py-2 text-xs"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[9px] text-slate-500 font-mono uppercase">Subject</label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => setFormData({...formData, subject: e.target.value})}
            placeholder="e.g. Internship Opportunities"
            className="w-full bg-slate-950 text-slate-100 hover:bg-slate-950/80 focus:bg-slate-900 border border-slate-850 focus:border-violet-600/70 focus:outline-none rounded-lg px-3 py-2 text-xs"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] text-slate-500 font-mono uppercase">Message Content *</label>
          <textarea
            required
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            placeholder="Tell me about your team or project..."
            className="w-full bg-slate-950 text-slate-100 hover:bg-slate-950/80 focus:bg-slate-900 border border-slate-850 focus:border-violet-600/70 focus:outline-none rounded-lg px-3 py-2 text-xs scroll-smooth"
          />
        </div>

        <button
          type="submit"
          disabled={isSending}
          className="w-full py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 font-bold text-white rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer disabled:opacity-40"
        >
          {isSending ? (
            <>
              <Loader2 size={13} className="animate-spin" />
              Sending Data...
            </>
          ) : (
            <>
              <Send size={13} />
              Submit Details Now
            </>
          )}
        </button>
      </form>
    </div>
  );
}
