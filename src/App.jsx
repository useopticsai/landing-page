import {
  Trash2,
  DollarSign,
  ServerCrash,
  Brain,
  Cloud,
  Users,
  Zap,
  Clock,
  Bot,
  CheckCircle2,
  XCircle,
  ArrowRight,
  TrendingUp,
  ChevronRight,
  Mail,
  Linkedin,
  BarChart3,
  ShieldCheck,
  Croissant,
} from 'lucide-react'

/* ─── Navbar ─── */
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-warm-white/80 backdrop-blur-md border-b border-cream-dark/30">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-sage rounded-lg flex items-center justify-center">
            <Croissant className="w-4 h-4 text-white" />
          </div>
          <span className="font-serif text-xl font-semibold text-charcoal">
            Optics AI
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm text-charcoal-light">
          <a href="#problem" className="hover:text-charcoal transition-colors">
            Problem
          </a>
          <a href="#how-it-works" className="hover:text-charcoal transition-colors">
            How It Works
          </a>
          <a href="#comparison" className="hover:text-charcoal transition-colors">
            Why Us
          </a>
          <a href="#economics" className="hover:text-charcoal transition-colors">
            ROI
          </a>
          <a href="#team" className="hover:text-charcoal transition-colors">
            Team
          </a>
        </div>
        <a
          href="#contact"
          className="bg-sage hover:bg-sage-dark text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
        >
          Get Early Access
        </a>
      </div>
    </nav>
  )
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-cream/60 border border-cream-dark/40 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-sage rounded-full animate-pulse" />
          <span className="text-sm text-charcoal-light font-medium">
            Now accepting early-access bakeries
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-tight mb-6">
          Optimizing Inventory
          <br />
          <span className="text-sage">& Operations</span> for Bakeries
        </h1>

        <p className="text-lg sm:text-xl text-charcoal-light max-w-2xl mx-auto mb-10 leading-relaxed">
          Eliminate the{' '}
          <span className="font-semibold text-terracotta">
            25% revenue leak
          </span>{' '}
          caused by overproduction with{' '}
          <span className="font-semibold text-sage-dark">
            85% accurate demand forecasting
          </span>
          .
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="bg-sage hover:bg-sage-dark text-white font-semibold px-8 py-3.5 rounded-xl transition-colors flex items-center gap-2 text-lg"
          >
            Request Early Access
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#how-it-works"
            className="text-charcoal-light hover:text-charcoal font-medium px-6 py-3.5 rounded-xl border border-cream-dark/50 hover:border-cream-dark transition-colors"
          >
            See How It Works
          </a>
        </div>

        {/* Social proof strip */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-warm-gray">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-sage" />
            <span>85% forecast accuracy</span>
          </div>
          <div className="w-px h-4 bg-cream-dark" />
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-sage" />
            <span>30-min setup</span>
          </div>
          <div className="w-px h-4 bg-cream-dark" />
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sage" />
            <span>No hardware required</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Problem ─── */
function Problem() {
  const problems = [
    {
      icon: Trash2,
      color: 'text-terracotta',
      bg: 'bg-terracotta/10',
      title: '$30K–$50K Lost Annually',
      description:
        'Bakeries throw away up to 25% of daily production. That is direct COGS — ingredients, labor, and energy — straight into the trash.',
    },
    {
      icon: DollarSign,
      color: 'text-terracotta',
      bg: 'bg-terracotta/10',
      title: '$10K+ Setup Fees',
      description:
        'Enterprise inventory platforms charge 5-figure upfront costs and require months of integration. Small bakeries simply cannot afford this.',
    },
    {
      icon: ServerCrash,
      color: 'text-terracotta',
      bg: 'bg-terracotta/10',
      title: 'Gut-Feel Ordering',
      description:
        'Without data-driven tools, bakers rely on intuition. Some days they overbake by 30%; other days they sell out by noon and lose revenue.',
    },
  ]

  return (
    <section id="problem" className="py-20 px-6 bg-cream/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-terracotta uppercase tracking-widest mb-3">
            The Problem
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            Bakeries Are Bleeding Revenue
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((p) => (
            <div
              key={p.title}
              className="bg-white rounded-2xl p-8 border border-cream-dark/30 hover:shadow-lg transition-shadow"
            >
              <div
                className={`w-12 h-12 ${p.bg} rounded-xl flex items-center justify-center mb-5`}
              >
                <p.icon className={`w-6 h-6 ${p.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-charcoal mb-2">
                {p.title}
              </h3>
              <p className="text-charcoal-light leading-relaxed text-sm">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── How it Works ─── */
function HowItWorks() {
  const steps = [
    {
      icon: Brain,
      title: 'Bayesian Hierarchical Modeling',
      description:
        'Our engine learns from a shared pool of 1,000+ bakeries. Even on Day 1, your forecasts benefit from patterns learned across the entire network — not just your own sparse data.',
      detail: 'Cross-business intelligence pooling',
    },
    {
      icon: Cloud,
      title: 'Real-Time Signal Integration',
      description:
        'Weather shifts, local events, holidays, social media buzz — our model ingests 15+ external signals and re-calibrates demand predictions in real time.',
      detail: 'Weather, events & seasonal data',
    },
    {
      icon: Users,
      title: 'Cross-Business Pooling',
      description:
        'A new muffin shop in Austin benefits from the demand curves of 200 similar bakeries. The hierarchical model "borrows strength" across the network for smarter predictions.',
      detail: 'Network-effect forecasting',
    },
    {
      icon: Bot,
      title: 'Agentic AI Co-Pilot',
      description:
        'An always-on AI assistant that proactively suggests production adjustments, flags anomalies, and auto-generates next-day prep sheets — no manual analysis needed.',
      detail: 'Proactive, not reactive',
    },
  ]

  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-sage uppercase tracking-widest mb-3">
            The Intelligence
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            How Optics AI Works
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {steps.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-2xl p-8 border border-cream-dark/30 hover:shadow-lg transition-shadow group"
            >
              <div className="w-12 h-12 bg-sage/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-sage/20 transition-colors">
                <s.icon className="w-6 h-6 text-sage" />
              </div>
              <h3 className="text-lg font-semibold text-charcoal mb-2">
                {s.title}
              </h3>
              <p className="text-charcoal-light leading-relaxed text-sm mb-4">
                {s.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sage bg-sage/10 px-3 py-1 rounded-full">
                <Zap className="w-3 h-3" />
                {s.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Competitive Edge ─── */
function CompetitiveEdge() {
  const features = [
    { name: 'Waste Elimination AI', optics: true, legacy: false },
    { name: 'Bayesian Forecasting Engine', optics: true, legacy: false },
    { name: '30-Minute Setup', optics: true, legacy: false },
    { name: 'Agentic AI Co-Pilot', optics: true, legacy: false },
    { name: 'Cross-Bakery Learning Network', optics: true, legacy: false },
    { name: 'Real-Time Weather & Event Data', optics: true, legacy: false },
    { name: 'No Setup Fees', optics: true, legacy: false },
  ]

  return (
    <section id="comparison" className="py-20 px-6 bg-cream/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-sage uppercase tracking-widest mb-3">
            Competitive Edge
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            Built Different from Legacy POS
          </h2>
        </div>

        <div className="bg-white rounded-2xl border border-cream-dark/30 overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-3 text-sm font-semibold border-b border-cream-dark/30">
            <div className="p-5 text-charcoal-light">Feature</div>
            <div className="p-5 text-center text-sage bg-sage/5">
              Optics AI
            </div>
            <div className="p-5 text-center text-warm-gray">
              Legacy POS
              <span className="block text-xs font-normal mt-0.5">
                Toast / Oracle
              </span>
            </div>
          </div>

          {/* Table Rows */}
          {features.map((f, i) => (
            <div
              key={f.name}
              className={`grid grid-cols-3 text-sm ${
                i < features.length - 1 ? 'border-b border-cream-dark/20' : ''
              }`}
            >
              <div className="p-4 px-5 text-charcoal font-medium flex items-center">
                {f.name}
              </div>
              <div className="p-4 flex items-center justify-center bg-sage/5">
                <CheckCircle2 className="w-5 h-5 text-sage" />
              </div>
              <div className="p-4 flex items-center justify-center">
                {f.legacy ? (
                  <CheckCircle2 className="w-5 h-5 text-sage" />
                ) : (
                  <XCircle className="w-5 h-5 text-cream-dark" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Unit Economics ─── */
function UnitEconomics() {
  return (
    <section id="economics" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-sage uppercase tracking-widest mb-3">
            Unit Economics
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            The Math Speaks for Itself
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Cost card */}
          <div className="bg-white rounded-2xl p-8 border border-cream-dark/30 text-center">
            <div className="w-14 h-14 bg-terracotta/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <DollarSign className="w-7 h-7 text-terracotta" />
            </div>
            <p className="text-sm text-warm-gray uppercase tracking-widest mb-2">
              You Pay
            </p>
            <p className="font-serif text-4xl font-bold text-charcoal">
              $399
              <span className="text-lg font-normal text-warm-gray">/mo</span>
            </p>
            <p className="text-sm text-charcoal-light mt-2">
              Flat rate. No setup fees.
            </p>
          </div>

          {/* Arrow / ROI card */}
          <div className="bg-sage rounded-2xl p-8 text-center text-white flex flex-col justify-center">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <p className="text-sm uppercase tracking-widest mb-2 text-white/70">
              Your Return
            </p>
            <p className="font-serif text-5xl font-bold">4x</p>
            <p className="text-sm mt-2 text-white/80">
              Average return on investment
            </p>
          </div>

          {/* Savings card */}
          <div className="bg-white rounded-2xl p-8 border border-cream-dark/30 text-center">
            <div className="w-14 h-14 bg-sage/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <BarChart3 className="w-7 h-7 text-sage" />
            </div>
            <p className="text-sm text-warm-gray uppercase tracking-widest mb-2">
              You Save
            </p>
            <p className="font-serif text-4xl font-bold text-charcoal">
              $2,000
              <span className="text-lg font-normal text-warm-gray">/mo</span>
            </p>
            <p className="text-sm text-charcoal-light mt-2">
              In reduced waste and optimized ops.
            </p>
          </div>
        </div>

        {/* Bottom visual flow */}
        <div className="mt-10 bg-cream/40 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm">
          <div className="flex items-center gap-2 text-charcoal font-medium">
            <span className="w-8 h-8 bg-terracotta/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-terracotta" />
            </span>
            $399/mo cost
          </div>
          <ChevronRight className="w-5 h-5 text-warm-gray hidden sm:block" />
          <div className="flex items-center gap-2 text-charcoal font-medium">
            <span className="w-8 h-8 bg-sage/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-sage" />
            </span>
            $2,000/mo savings
          </div>
          <ChevronRight className="w-5 h-5 text-warm-gray hidden sm:block" />
          <div className="flex items-center gap-2 text-sage-dark font-semibold">
            <span className="w-8 h-8 bg-sage/20 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-sage" />
            </span>
            $1,601/mo net gain
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Team ─── */
function Team() {
  const members = [
    {
      name: 'Mohammad Alrahmah',
      role: 'Co-Founder & CEO',
      education: 'Cornell University',
      degrees: 'Computer Science & Economics',
      bio: 'Combines deep technical expertise with economic modeling to architect the Bayesian forecasting engine powering Optics AI.',
      initials: 'MA',
    },
    {
      name: 'Hashem Alrahmah',
      role: 'Co-Founder & CTO',
      education: 'University of Virginia',
      degrees: 'Data Science & Computer Science',
      bio: 'Specializes in building production ML systems and scalable data pipelines that turn messy bakery data into actionable predictions.',
      initials: 'HA',
    },
  ]

  return (
    <section id="team" className="py-20 px-6 bg-cream/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-sage uppercase tracking-widest mb-3">
            The Team
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
            Built by Operators & Engineers
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {members.map((m) => (
            <div
              key={m.name}
              className="bg-white rounded-2xl p-8 border border-cream-dark/30 hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-sage/10 rounded-2xl flex items-center justify-center mb-5">
                <span className="font-serif text-xl font-bold text-sage">
                  {m.initials}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-charcoal">{m.name}</h3>
              <p className="text-sm text-sage font-medium mb-1">{m.role}</p>
              <p className="text-xs text-warm-gray mb-4">
                {m.education} — {m.degrees}
              </p>
              <p className="text-sm text-charcoal-light leading-relaxed">
                {m.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Footer / Contact ─── */
function Footer() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-charcoal rounded-3xl p-10 sm:p-14 text-white">
          <div className="w-14 h-14 bg-sage rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Croissant className="w-7 h-7 text-white" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
            Ready to Stop Losing Revenue?
          </h2>
          <p className="text-white/60 mb-8 max-w-md mx-auto leading-relaxed">
            Join our early-access program and start saving from Day 1. Limited
            spots available for launch partners.
          </p>
          <a
            href="mailto:team@opticsai.co"
            className="inline-flex items-center gap-2 bg-sage hover:bg-sage-dark text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-lg"
          >
            <Mail className="w-5 h-5" />
            Get Early Access
          </a>
          <p className="text-white/40 text-sm mt-4">team@opticsai.co</p>
        </div>
      </div>

      {/* Bottom footer */}
      <div className="max-w-6xl mx-auto mt-14 pt-8 border-t border-cream-dark/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-warm-gray">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-sage rounded-md flex items-center justify-center">
            <Croissant className="w-3 h-3 text-white" />
          </div>
          <span className="font-serif font-semibold text-charcoal">
            Optics AI
          </span>
          <span className="text-warm-gray">
            &copy; {new Date().getFullYear()}
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="mailto:team@opticsai.co"
            className="hover:text-charcoal transition-colors flex items-center gap-1.5"
          >
            <Mail className="w-4 h-4" />
            Contact
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-charcoal transition-colors flex items-center gap-1.5"
          >
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─── App ─── */
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <CompetitiveEdge />
      <UnitEconomics />
      <Team />
      <Footer />
    </div>
  )
}
