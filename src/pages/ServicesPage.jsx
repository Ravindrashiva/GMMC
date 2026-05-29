import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Cpu, Smartphone, Globe, BarChart3, Building2, Headphones,
  ArrowUpRight, CheckCircle2, Zap, Shield, Users, TrendingUp,
  Clock, Star, ArrowRight, ChevronRight
} from "lucide-react";

/* ─────────────────── DATA ─────────────────── */
const services = [
  {
    id: "servicenow",
    title: "ServiceNow",
    icon: <Cpu size={22} />,
    desc: "Enterprise workflow automation and ITSM transformation that cuts resolution time by up to 60%.",
    features: ["ITSM / ITOM", "Custom Workflows", "Portal Design"],
    glow: "group-hover:bg-sky-500/10",
    accent: "sky",
    tag: "Enterprise",
  },
  {
    id: "mobile-dev",
    title: "Mobile Apps",
    icon: <Smartphone size={22} />,
    desc: "High-performance iOS & Android applications built with React Native and native SDKs.",
    features: ["React Native", "App Store Launch", "Push Notifications"],
    glow: "group-hover:bg-indigo-500/10",
    accent: "indigo",
    tag: "Cross-Platform",
  },
  {
    id: "web-dev",
    title: "Web Development",
    icon: <Globe size={22} />,
    desc: "Scalable React-based web systems — from landing pages to complex SaaS dashboards.",
    features: ["React / Next.js", "REST & GraphQL", "Cloud Deploy"],
    glow: "group-hover:bg-purple-500/10",
    accent: "purple",
    tag: "Full-Stack",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: <BarChart3 size={22} />,
    desc: "Data-driven SEO, paid media, and content strategies that compound growth month-over-month.",
    features: ["SEO / SEM", "Content Strategy", "Analytics"],
    glow: "group-hover:bg-emerald-500/10",
    accent: "emerald",
    tag: "Growth",
  },
  {
    id: "bpo-services",
    title: "BPO Services",
    icon: <Building2 size={22} />,
    desc: "Efficient back-office operations — data entry, finance, HR, and process outsourcing at scale.",
    features: ["Finance & Accounting", "HR Operations", "Data Processing"],
    glow: "group-hover:bg-amber-500/10",
    accent: "amber",
    tag: "Operations",
  },
  {
    id: "voice-process",
    title: "Voice Process",
    icon: <Headphones size={22} />,
    desc: "24/7 multilingual support and technical assistance delivered by trained specialists.",
    features: ["Inbound / Outbound", "Tech Support", "CRM Integration"],
    glow: "group-hover:bg-rose-500/10",
    accent: "rose",
    tag: "Support",
  },
];

const stats = [
  { icon: <Users size={18} />, value: "200+", label: "Clients Served" },
  { icon: <Star size={18} />, value: "4.9★", label: "Avg. Rating" },
  { icon: <TrendingUp size={18} />, value: "98%", label: "Retention Rate" },
  { icon: <Clock size={18} />, value: "72h", label: "Avg. Kickoff Time" },
];

const process = [
  { step: "01", title: "Discovery", desc: "We deep-dive into your business goals, tech stack, and success metrics." },
  { step: "02", title: "Strategy", desc: "A tailored roadmap is crafted with clear milestones and deliverables." },
  { step: "03", title: "Execution", desc: "Agile sprints ensure rapid, transparent delivery with daily updates." },
  { step: "04", title: "Growth", desc: "Post-launch support, analytics, and continuous optimisation." },
];

/* ─────────────────── ACCENT COLOUR MAP ─────────────────── */
const accentMap = {
  sky:     { badge: "text-sky-400 bg-sky-500/10 border-sky-500/25",     tag: "text-sky-400" },
  indigo:  { badge: "text-indigo-400 bg-indigo-500/10 border-indigo-500/25", tag: "text-indigo-400" },
  purple:  { badge: "text-purple-400 bg-purple-500/10 border-purple-500/25", tag: "text-purple-400" },
  emerald: { badge: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25", tag: "text-emerald-400" },
  amber:   { badge: "text-amber-400 bg-amber-500/10 border-amber-500/25",   tag: "text-amber-400" },
  rose:    { badge: "text-rose-400 bg-rose-500/10 border-rose-500/25",     tag: "text-rose-400" },
};

/* ─────────────────── COMPONENT ─────────────────── */
const ServicesPage = () => {
  return (
    <div className="min-h-screen text-white pb-24 overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative py-20 px-6 text-center">
        {/* Subtle grid background */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "48px 48px" }} />

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.span
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-block px-3 py-1 mb-5 text-[9px] font-black tracking-[0.4em] uppercase bg-sky-500/10 text-sky-400 rounded-full border border-sky-500/20 backdrop-blur-sm"
          >
            What We Do
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.08 }}
            className="text-5xl md:text-6xl font-black mb-5 tracking-tighter uppercase leading-none"
          >
            Our <span className="text-sky-500">Services</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.18 }}
            className="text-slate-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed"
          >
            End-to-end digital solutions — from enterprise automation to mobile apps — engineered to move your business forward.
          </motion.p>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="px-6 max-w-5xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-2 rounded-2xl bg-white/[0.03] border border-white/8 py-5 px-4 text-center">
              <span className="text-sky-400">{s.icon}</span>
              <span className="text-2xl font-black tracking-tight text-white">{s.value}</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── SERVICE CARDS ── */}
      <section className="px-6 max-w-6xl mx-auto mb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => {
            const colors = accentMap[service.accent];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className={`group relative rounded-[2rem] bg-white/[0.03] border border-white/10 p-7 flex flex-col justify-between overflow-hidden transition-all duration-500 hover:border-sky-500/40 hover:-translate-y-1`}
              >
                {/* Glow */}
                <div className={`absolute inset-0 transition-colors duration-500 ${service.glow} pointer-events-none`} />

                <div className="relative z-10">
                  {/* Tag */}
                  <span className={`inline-block mb-4 text-[9px] font-black tracking-[0.3em] uppercase px-2.5 py-1 rounded-full border ${colors.badge}`}>
                    {service.tag}
                  </span>

                  {/* Icon */}
                  <div className="text-sky-400 mb-4 bg-white/5 w-fit p-3.5 rounded-xl border border-white/5 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-slate-950 transition-all duration-500">
                    {service.icon}
                  </div>

                  {/* Title & Desc */}
                  <h2 className="text-lg font-black tracking-tight mb-2 uppercase group-hover:text-sky-400 transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-slate-400 text-[11px] leading-relaxed mb-4">
                    {service.desc}
                  </p>

                  {/* Feature pills */}
                  <ul className="flex flex-col gap-1.5">
                    {service.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-2 text-[10px] text-slate-400">
                        <CheckCircle2 size={11} className={colors.tag} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <Link
                  to={`/services/${service.id}`}
                  className="relative z-10 flex items-center justify-between mt-6 pt-5 border-t border-white/[0.06]"
                >
                  <span className="text-[10px] font-black uppercase tracking-widest text-sky-500/80 group-hover:text-sky-400 transition-colors">
                    View Details
                  </span>
                  <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-slate-950 transition-all duration-300">
                    <ArrowUpRight size={16} />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── HOW WE WORK ── */}
      <section className="px-6 max-w-5xl mx-auto mb-24">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 mb-4 text-[9px] font-black tracking-[0.4em] uppercase bg-sky-500/10 text-sky-400 rounded-full border border-sky-500/20">
            Process
          </span>
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">
            How We <span className="text-sky-500">Work</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {process.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl bg-white/[0.03] border border-white/8 p-6 flex flex-col gap-3"
            >
              {/* Step number */}
              <span className="text-4xl font-black text-white/[0.06] tracking-tighter select-none">{p.step}</span>
              <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/25 flex items-center justify-center">
                <Zap size={14} className="text-sky-400" />
              </div>
              <h3 className="font-black text-sm uppercase tracking-widest text-white">{p.title}</h3>
              <p className="text-slate-400 text-[11px] leading-relaxed">{p.desc}</p>

              {/* Connector arrow (all but last) */}
              {i < process.length - 1 && (
                <ChevronRight size={16} className="absolute -right-3 top-1/2 -translate-y-1/2 text-sky-500/40 hidden lg:block z-10" />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="px-6 max-w-5xl mx-auto mb-24">
        <div className="rounded-[2rem] bg-white/[0.02] border border-white/8 p-10 md:p-14 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3 py-1 mb-4 text-[9px] font-black tracking-[0.4em] uppercase bg-sky-500/10 text-sky-400 rounded-full border border-sky-500/20">
              Why Us
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">
              Built For <span className="text-sky-500">Results,</span><br />Not Just Delivery
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              We combine deep technical expertise with a genuine focus on outcomes — not just timelines. Every engagement is treated like a partnership, not a project ticket.
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {[
              { icon: <Shield size={15} />, title: "Dedicated Teams", desc: "Your own pod of engineers and strategists." },
              { icon: <Zap size={15} />, title: "Agile Delivery", desc: "2-week sprints with full visibility at every stage." },
              { icon: <Star size={15} />, title: "Quality First", desc: "Rigorous QA and code reviews before every release." },
              { icon: <TrendingUp size={15} />, title: "Long-Term Partnership", desc: "We stay engaged well beyond the launch date." },
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="mt-0.5 w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0 text-sky-400">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-wide text-white">{item.title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[2rem] overflow-hidden border border-sky-500/20 bg-gradient-to-br from-sky-500/10 via-transparent to-indigo-500/10 p-10 md:p-14 text-center"
        >
          {/* Decorative blobs */}
          <div className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-3">
              Ready to <span className="text-sky-400">Get Started?</span>
            </h2>
            <p className="text-slate-400 text-sm mb-8 max-w-md mx-auto">
              Let's scope your project together — no commitment, just a clear plan tailored to your goals.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm uppercase tracking-widest transition-all duration-300 hover:scale-105"
            >
              Book a Free Consultation
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default ServicesPage;