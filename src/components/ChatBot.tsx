/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react';
import { ChatMessage } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const SUGGESTED_QUESTIONS = [
  "What is Jhanshi's computer science CGPA?",
  "Tell me about the Django Neobank App.",
  "Which AI certificates does she hold?",
  "What are her key technical strengths?",
  "Is Jhanshi looking for an internship?",
];

export default function ChatBot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! I am Jhanshi's AI Career Twin. Ask me anything about her projects (like her Neobank or Health AI App), her computer science education at Malla Reddy Engineering College, or her tech skills!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorStatus(null);
    const userMsgId = `user_${Date.now()}`;
    const userMessage: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map(m => ({ role: m.sender === 'user' ? 'user' : 'model', parts: [{ text: m.text }] }))
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to reach AI Twin service.');
      }

      const data = await response.json();
      const aiMessage: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: data.text || "I appreciate your message! Is there anything else I can assist with regarding Jhanshi's profile?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err: any) {
      console.error(err);
      setErrorStatus("Could not fetch answer. Running in offline/sandbox mode? No worries! Check out her resume tabs!");
      
      // Inject friendly offline response
      const fallbackMsg: ChatMessage = {
        id: `ai_fallback_${Date.now()}`,
        sender: 'ai',
        text: "I might be experiencing a sandbox connection delay, but let me share that Jhanshi is a fast learner, specializes in Python/Django backend systems, and currently maintains an excellent 8.96 CGPA in her computer science studies!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome_reset',
        sender: 'ai',
        text: "Inbox cleared! I am ready to answer any questions you have about Dodagunta Jhanshi's career profile, technical portfolio, or leadership attributes.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setErrorStatus(null);
  };

  return (
    <div className="flex flex-col h-[520px] bg-[#0f172a] border border-violet-900/30 rounded-2xl overflow-hidden shadow-2xl relative">
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-violet-950 to-indigo-950 border-b border-violet-900/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-violet-600/20 text-violet-400 rounded-lg">
            <Bot size={18} className="animate-pulse" />
          </div>
          <div>
            <span className="font-display font-medium text-sm text-slate-100 flex items-center gap-2">
              Jhanshi's AI Twin
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            </span>
            <p className="text-[10px] text-violet-300 font-mono">POWERED BY GEMINI 3.5 FLASH</p>
          </div>
        </div>
        
        <button 
          onClick={clearChat}
          title="Reset Conversation"
          className="p-1.5 hover:bg-violet-900/40 text-violet-400 hover:text-white rounded-lg transition-colors cursor-pointer"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-[#0f172a] to-[#0b0f19]">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : ''}`}
            >
              {msg.sender === 'ai' && (
                <div className="w-7 h-7 rounded-lg bg-violet-900/20 text-violet-400 flex items-center justify-center border border-violet-800/20 flex-shrink-0">
                  <Bot size={14} />
                </div>
              )}
              
              <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs ${
                msg.sender === 'user' 
                  ? 'bg-violet-600 text-white rounded-tr-none shadow-md shadow-violet-900/10'
                  : 'bg-slate-800/80 border border-slate-700/50 text-slate-200 rounded-tl-none font-sans leading-relaxed'
              }`}>
                {msg.sender === 'ai' && msg.id !== 'welcome' && msg.id !== 'welcome_reset' ? (
                  <div className="space-y-1 whitespace-pre-line">
                    {msg.text}
                  </div>
                ) : (
                  <p className="whitespace-pre-line">{msg.text}</p>
                )}
                
                <span className={`block text-[9px] mt-1.5 text-right font-mono ${
                  msg.sender === 'user' ? 'text-violet-200' : 'text-slate-500'
                }`}>
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-indigo-900/20 text-indigo-400 flex items-center justify-center border border-indigo-800/20 flex-shrink-0">
                  <User size={14} />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-violet-950 text-violet-400 flex items-center justify-center border border-violet-900/20 flex-shrink-0">
              <Bot size={14} />
            </div>
            <div className="bg-slate-800/40 border border-slate-800/60 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-bounce"></span>
            </div>
          </div>
        )}

        {errorStatus && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center gap-2.5 text-amber-200 text-xs text-center font-sans">
            <AlertCircle size={14} className="flex-shrink-0 text-amber-400" />
            <span>{errorStatus}</span>
          </div>
        )}
        
        <div ref={bottomRef} />
      </div>

      {/* Suggested Questions Section */}
      <div className="px-3 py-2 bg-[#090d1a] border-t border-slate-800/40">
        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-1.5 flex items-center gap-1">
          <Sparkles size={10} className="text-violet-400" /> Click to Ask
        </span>
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar scroll-smooth">
          {SUGGESTED_QUESTIONS.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)}
              className="px-2.5 py-1 text-[10px] bg-slate-800/50 hover:bg-slate-800 hover:text-violet-300 text-slate-400 border border-slate-800 rounded-full transition-all flex-shrink-0 cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input area */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="p-2.5 bg-[#0b0f19] border-t border-violet-900/20 flex items-center gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about her skills, Django apps, Azure... "
          className="flex-grow bg-slate-900 hover:bg-slate-950 focus:bg-slate-950 text-slate-100 border border-slate-800 focus:border-violet-600/70 focus:outline-none rounded-xl px-3 py-1.5 text-xs transition-all placeholder-slate-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="p-1.5 bg-violet-600 hover:bg-violet-700 active:scale-95 text-white rounded-xl transition-all flex-shrink-0 cursor-pointer disabled:opacity-50"
          disabled={!input.trim() || isLoading}
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  );
}
