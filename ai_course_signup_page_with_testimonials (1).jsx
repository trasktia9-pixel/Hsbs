import React from "react";
import { useState } from "react";
import { Check, Star, ArrowRight, Shield, PlayCircle, TrendingUp, Lock, Rocket, Sparkles } from "lucide-react";

export default function AICourseSignupPage() {
  const [email, setEmail] = useState("");

  const features = [
    { icon: <Shield className="w-5 h-5" />, title: "Data & Privacy Basics", desc: "GDPR/CCPA essentials and practical templates." },
    { icon: <PlayCircle className="w-5 h-5" />, title: "Hands-on Demos", desc: "Short, practical videos & worksheets for every step." },
    { icon: <TrendingUp className="w-5 h-5" />, title: "Revenue Focused", desc: "Automations that save time and grow profit." },
    { icon: <Rocket className="w-5 h-5" />, title: "Fast Launch", desc: "Build and deploy your first AI workflow this week." },
  ];

  const modules = [
    { n: 1, title: "Foundations of AI for Business", bullets: ["What AI can/can’t do", "Key terms—LLMs, ML, GenAI", "Real SMB case studies"] },
    { n: 2, title: "Data & Privacy Basics", bullets: ["Data inventory & cleanup", "Consent & policies", "Template downloads"] },
    { n: 3, title: "AI Tool Landscape", bullets: ["ChatGPT, Claude, Midjourney, Runway", "Zapier/Make automations", "Choose your stack"] },
    { n: 4, title: "Marketing Automation", bullets: ["Content & email flows", "Lead-capture chatbots", "Analytics & optimization"] },
    { n: 5, title: "Ops & Finance Automation", bullets: ["Inventory & scheduling", "Sales forecasting", "AI bookkeeping"] },
    { n: 6, title: "Advanced Workflows", bullets: ["Custom GPTs", "Voice & image AI", "End-to-end pipelines"] },
    { n: 7, title: "Monetization & Scaling", bullets: ["Value-based pricing", "ROI tracking", "Hiring & outsourcing"] },
    { n: 8, title: "Capstone Project", bullets: ["Your live automation", "Guided rubric", "Showcase & feedback"] },
  ];

  const testimonials = [
    {
      name: "Renee S.", role: "Boutique Owner",
      quote:
        "We automated weekly promos and inventory alerts in 3 days. Email revenue up 38% in month one.",
      rating: 5,
    },
    {
      name: "Marco D.", role: "Local Cafe Chain",
      quote:
        "The ROI calculator showed us exactly where to start. Labor hours down 12% with simple AI workflows.",
      rating: 5,
    },
    {
      name: "Priya K.", role: "Consultant",
      quote:
        "The templates and prompts are gold. Landed two new clients using the course playbooks.",
      rating: 5,
    },
  ];

  const tiers = [
    {
      name: "Starter",
      price: "$297",
      cta: "Enroll Starter",
      url: "https://square.link/u/oWcPIpzd",
      perks: ["Full course access", "Downloadable templates", "Quizzes & capstone"],
    },
    {
      name: "Pro",
      highlight: true,
      price: "$497",
      cta: "Enroll Pro",
      url: "https://square.link/u/oWcPIpzd",
      perks: ["Everything in Starter", "Live monthly Q&A", "Private community"],
    },
    {
      name: "VIP",
      price: "$997",
      cta: "Enroll VIP",
      url: "https://square.link/u/oWcPIpzd",
      perks: ["Everything in Pro", "1-on-1 strategy call", "Done-with-you setup guide"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-900/50 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            <span className="font-semibold tracking-wide">MOBD2 AI Academy</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://mobd2ai.com" className="text-sm hover:opacity-90">mobd2ai.com</a>
            <a href="#pricing" className="text-sm hover:opacity-90 inline-flex items-center gap-1">
              Enroll <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 pt-14 pb-10 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            AI for Small Businesses
            <span className="block text-sky-400">From Zero to Automation Hero</span>
          </h1>
          <p className="mt-4 text-slate-300">
            Learn the exact playbooks to automate marketing, operations, and finance in under a week. Beginner-friendly, ROI-driven, and packed with templates.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = "mailto:CONTACT_EMAIL?subject=AI%20Course%20Signup&body=" + encodeURIComponent(email);
            }}
            className="mt-6 flex gap-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email for a free lesson"
              className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
            <button className="bg-sky-500 hover:bg-sky-400 text-slate-900 font-semibold rounded-xl px-5">
              Get Free Lesson
            </button>
          </form>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-400">
            <Lock className="w-4 h-4" /> No spam. Unsubscribe anytime.
          </div>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {features.map((f, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-sky-300">{f.icon}<span className="font-medium">{f.title}</span></div>
                <p className="mt-1 text-sm text-slate-300">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 shadow-2xl">
          <div className="aspect-video rounded-2xl bg-black/40 grid place-items-center">
            <PlayCircle className="w-16 h-16 opacity-80" />
          </div>
          <p className="mt-3 text-sm text-slate-300">Preview: How to map your first AI automation in 10 minutes.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10" id="testimonials">
        <h2 className="text-3xl font-bold">What students are saying</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className={`rounded-3xl p-6 border border-white/10 bg-white/5`}>
              <div className="flex items-center gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="mt-3 text-slate-100">“{t.quote}”</p>
              <p className="mt-4 text-sm text-slate-300">— {t.name}, {t.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10" id="curriculum">
        <h2 className="text-3xl font-bold">Curriculum</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {modules.map((m) => (
            <div key={m.n} className="rounded-3xl p-6 border border-white/10 bg-white/5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">Module {m.n}: {m.title}</h3>
                <span className="text-xs text-sky-300">~45–60 min</span>
              </div>
              <ul className="mt-3 space-y-2">
                {m.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-200"><Check className="w-4 h-4 mt-1 text-sky-300" /> <span>{b}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10" id="pricing">
        <h2 className="text-3xl font-bold">Choose your plan</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div key={t.name} className={`rounded-3xl p-6 border ${t.highlight ? "border-sky-400 bg-sky-500/10" : "border-white/10 bg-white/5"}`}>
              <p className="text-sm uppercase tracking-wide text-slate-300">{t.name}</p>
              <p className="mt-1 text-4xl font-extrabold">{t.price}</p>
              <ul className="mt-4 space-y-2">
                {t.perks.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-200"><Check className="w-4 h-4 mt-1 text-sky-300" /> <span>{p}</span></li>
                ))}
              </ul>
              <a href={t.url} className={`mt-6 inline-flex items-center justify-center w-full rounded-xl px-4 py-3 font-semibold ${t.highlight ? "bg-sky-400 text-slate-900 hover:bg-sky-300" : "bg-white/10 hover:bg-white/20"}`}>
                {t.cta}
              </a>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-slate-400">30-day money-back guarantee.</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10" id="faq">
        <h2 className="text-3xl font-bold">Frequently asked questions</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6 text-slate-200">
          <div>
            <p className="font-semibold">Is this beginner-friendly?</p>
            <p className="text-slate-300">Yes. No prior AI or coding experience required.</p>
          </div>
          <div>
            <p className="font-semibold">How long does it take?</p>
            <p className="text-slate-300">About 6–8 hours total, or one week part-time.</p>
          </div>
          <div>
            <p className="font-semibold">Do I get templates?</p>
            <p className="text-slate-300">Yes—prompt packs, policy templates, and an ROI calculator.</p>
          </div>
          <div>
            <p className="font-semibold">Can I use it for automotive/OBD-II?</p>
            <p className="text-slate-300">Absolutely. The capstone can be tailored to MOBD2 AI use-cases.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-slate-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} MOBD2 AI • All rights reserved. | <a className="hover:text-white" href="https://mobd2ai.com">mobd2ai.com</a></p>
          <div className="flex gap-6">
            <a className="hover:text-white" href="mailto:CONTACT_EMAIL">Contact</a>
            <a className="hover:text-white" href="#">Privacy</a>
            <a className="hover:text-white" href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
