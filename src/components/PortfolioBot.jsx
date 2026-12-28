import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, X } from 'lucide-react';

const PRESETS = [
  "What are Irfan's skills?",
  'Explain MindTwin results',
  'Tell me about CivicGov Portal',
  'What does VMAKITEC build?',
];

function getAnswer(q) {
  const lower = q.toLowerCase();
  if (lower.includes('mindtwin')) {
    return 'MindTwin is Irfan’s ongoing final-year AI mental health platform (Flutter, Wear OS, Firebase, Node.js, FastAPI, scikit-learn). It supports 3 user groups (patients, therapists, caregivers) and flagged 27 of 28 crisis sentences on a 40-sentence unseen test set.';
  }
  if (lower.includes('civicgov') || lower.includes('complaint')) {
    return 'CivicGov Portal is a real-time civic complaint management system (Node.js, Express, MongoDB, Socket.IO, Leaflet, Chart.js) managing 3 roles & 4 statuses with token auth, before/after photo proof, and automated staff assignment.';
  }
  if (lower.includes('vmakitec') || lower.includes('charge') || lower.includes('price')) {
    return 'VMAKITEC (MSME-registered in Chennai, Jan 2026–Present) delivers client websites, mobile apps, landing pages (including yaskitchen.com with pricing & WhatsApp booking), AI solutions, BI dashboards, and local SEO for 2 brands.';
  }
  if (lower.includes('skill') || lower.includes('ai') || lower.includes('python') || lower.includes('data')) {
    return 'Irfan works with Python, SQL, PostgreSQL, JavaScript, MongoDB, Pandas, NumPy, Power BI, scikit-learn, FastAPI, Node.js, Express, Socket.IO, Flutter, Firebase, Wear OS, and Local SEO—backed by Oracle Agentic AI & IIT Guwahati NPTEL Elite + Gold (92%).';
  }
  if (lower.includes('hire') || lower.includes('contact') || lower.includes('email')) {
    return 'Reach Irfan via WhatsApp (+91 70927 68612), email (irfankhanjaffer@gmail.com), or the 5-step Contact form below!';
  }
  return 'Irfan Khan J is a final-year B.Tech AI & Data Science student (CGPA 8.28/10, graduating 2027) and Co-Founder of Vmakitec. Ask about E-Commerce Analysis (1,465 listings), MindTwin, CivicGov Portal, or VMAKITEC!';
}

export default function PortfolioBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Irfan's Portfolio Assistant. Ask me about his AI/ML skills, projects, or VMAKITEC.",
    },
  ]);

  const ask = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'bot', text: getAnswer(trimmed) },
    ]);
    setInput('');
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-5 sm:bottom-5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            className="mb-3 flex h-[380px] w-[calc(100vw-2rem)] max-w-[350px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-ink text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/15 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cobalt text-white">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium">Irfan&apos;s Assistant</p>
                  <p className="text-[10px] text-white/50">Instant Portfolio Guide</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1 text-white/60 hover:bg-white/10 hover:text-white"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-3.5"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-auto bg-cobalt text-white'
                      : 'border border-white/10 bg-white/5 text-white/85'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => ask(p)}
                    className="rounded-full border border-cobalt/40 bg-cobalt/15 px-2.5 py-1 text-[11px] text-cobalt-soft hover:bg-cobalt hover:text-white transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 border-t border-white/15 p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white placeholder:text-white/40 focus:border-cobalt focus:outline-none"
              />
              <button
                type="submit"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-cobalt text-white hover:bg-cobalt-hover"
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-label="Open portfolio assistant"
        onClick={() => setOpen(!open)}
        className="inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-ink text-xs font-medium text-white shadow-xl transition-all hover:bg-cobalt sm:h-auto sm:w-auto sm:px-4 sm:py-2.5"
      >
        <Bot className="h-5 w-5 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">Assistant</span>
      </button>
    </div>
  );
}
