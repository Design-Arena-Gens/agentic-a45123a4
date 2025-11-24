import Image from "next/image";
import Link from "next/link";

const stats = [
  { label: "Energy Savings", value: "38%" },
  { label: "Flow Capacity", value: "12,500 L/h" },
  { label: "Noise Level", value: "42 dB" },
];

const features = [
  {
    title: "Adaptive Flow Control",
    description:
      "AI-powered sensors regulate pressure and volume in real time, protecting piping while delivering consistent output.",
    icon: "💧",
  },
  {
    title: "Ultra-Efficient Motor",
    description:
      "Permanent magnet motor delivers best-in-class efficiency with negligible heat loss and ultra-low maintenance.",
    icon: "⚡️",
  },
  {
    title: "Remote Monitoring",
    description:
      "Cloud dashboard with predictive insights, usage alerts, and BMS integrations for total control from anywhere.",
    icon: "📡",
  },
];

const solutions = [
  {
    title: "Commercial Buildings",
    copy: "Stabilize pressure across multi-level systems and cut chiller load with automated night-mode cycles.",
  },
  {
    title: "Agriculture & Irrigation",
    copy: "Deliver precision watering schedules with zone-based flow mapping built to conserve every drop.",
  },
  {
    title: "Hospitality & Wellness",
    copy: "Maintain crystal-clear spa circuits and guest amenities with whispered operation at any hour.",
  },
];

const testimonials = [
  {
    quote:
      "We upgraded two towers to AquaPulse X and immediately saw a measurable reduction in energy spend without compromising delivery.",
    name: "Elena Cruz",
    role: "Facilities Director, ClearWave Residences",
  },
  {
    quote:
      "Installation was seamless. The smart diagnostics constantly tune our irrigation, letting us respond to microclimate shifts in days, not weeks.",
    name: "Isaac Mensah",
    role: "Lead Agronomist, Verdant Farms",
  },
];

const faqs = [
  {
    question: "Does AquaPulse X integrate with existing building management systems?",
    answer:
      "Yes. BACnet, Modbus, and OPC-UA protocols are supported out of the box, and our API enables custom integrations in minutes.",
  },
  {
    question: "What ongoing maintenance is required?",
    answer:
      "Predictive diagnostics notify you when filter replacements or seal inspections are due. Most sites only require quarterly visual checks.",
  },
  {
    question: "Can I monitor pumps across multiple locations?",
    answer:
      "The AquaCloud dashboard centralizes live telemetry, historical reporting, and remote controls across every deployed unit.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_right,rgba(45,212,191,0.25),transparent_55%)]" />
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-24 pt-10 lg:flex-row lg:items-center lg:gap-20">
          <nav className="flex w-full items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-cyan-400/10 text-xl font-semibold text-cyan-300 ring-1 ring-cyan-300/30">
                AP
              </span>
              <p className="text-lg font-semibold tracking-tight text-slate-100">
                AquaPulse X
              </p>
            </div>
            <div className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
              <Link className="transition hover:text-white" href="#features">
                Features
              </Link>
              <Link className="transition hover:text-white" href="#solutions">
                Solutions
              </Link>
              <Link className="transition hover:text-white" href="#testimonials">
                Proof
              </Link>
              <Link className="transition hover:text-white" href="#faqs">
                FAQs
              </Link>
            </div>
            <Link
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-900 shadow-[0_10px_35px_rgba(34,211,238,0.35)] transition hover:bg-cyan-300"
              href="#consultation"
            >
              Book Consultation
            </Link>
          </nav>
          <div className="grid w-full max-w-3xl gap-8 lg:gap-12">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300/80">
                Smart Water Control
                <span className="h-[1px] w-12 bg-cyan-500/40" />
              </p>
              <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Reimagine high-volume water delivery with silent, adaptive intelligence.
              </h1>
              <p className="text-pretty text-lg text-slate-300 sm:text-xl">
                AquaPulse X is the premium pump engineered to stabilize pressure, eliminate waste, and give engineers an always-on command center for distributed water systems.
              </p>
            </div>
            <div className="flex flex-col gap-6 rounded-3xl bg-slate-900/60 p-8 ring-1 ring-white/5 backdrop-blur-md md:flex-row md:items-center">
              <div className="relative mx-auto h-48 w-full max-w-xs md:mx-0">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/30 via-sky-500/20 to-transparent blur-3xl" />
                <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-slate-900/60 ring-1 ring-cyan-300/20">
                  <Image
                    src="/water-pump.svg"
                    alt="AquaPulse X smart water pump"
                    width={220}
                    height={200}
                    priority
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-4 text-sm text-slate-300">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-cyan-300/80">
                  Live Telemetry
                  <span className="h-px w-8 bg-cyan-300/50" />
                </div>
                <p className="text-base text-slate-100">
                  Visualize every pump cycle, pressure spike, and maintenance alert from the AquaCloud dashboard—built for responsive teams managing critical water infrastructure.
                </p>
                <div className="flex flex-wrap items-center gap-6 text-sm">
                  {stats.map((stat) => (
                    <div key={stat.label} className="space-y-1">
                      <p className="text-2xl font-semibold text-white">{stat.value}</p>
                      <p className="text-xs uppercase tracking-widest text-slate-400">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-32">
        <section id="features" className="grid gap-12">
          <div className="flex flex-col gap-4 text-center md:mx-auto md:max-w-3xl">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Engineered for precision, built for relentless uptime.
            </h2>
            <p className="text-lg text-slate-400">
              Every component is co-designed with field engineers to keep critical water lines resilient, responsive, and auditable.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-slate-900/50 p-8 transition hover:border-cyan-400/40 hover:bg-slate-900/80"
              >
                <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-cyan-500/10 blur-3xl transition group-hover:bg-cyan-400/20" />
                <p className="text-3xl">{feature.icon}</p>
                <h3 className="mt-6 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="solutions"
          className="grid gap-12 rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900 via-slate-900/70 to-slate-950 p-10"
        >
          <div className="flex flex-col gap-3 md:max-w-2xl">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Precision fit for your water network.
            </h2>
            <p className="text-lg text-slate-400">
              Configurable drive profiles and modular manifolds adapt AquaPulse X to virtually any environment.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {solutions.map((solution) => (
              <div key={solution.title} className="space-y-3 rounded-2xl bg-slate-900/50 p-6 ring-1 ring-white/5">
                <h3 className="text-lg font-semibold text-white">{solution.title}</h3>
                <p className="text-sm text-slate-300">{solution.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="testimonials"
          className="grid gap-12 rounded-3xl border border-white/5 bg-slate-900/40 p-10 backdrop-blur"
        >
          <div className="flex flex-col gap-3 md:max-w-2xl">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Trusted by teams who cannot afford downtime.</h2>
            <p className="text-lg text-slate-400">
              From skyscraper facilities to high-precision irrigation, AquaPulse X keeps mission-critical water lines protected and predictable.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="flex h-full flex-col justify-between rounded-2xl bg-slate-900/70 p-6 ring-1 ring-white/5">
                <p className="text-pretty text-sm text-slate-200">{testimonial.quote}</p>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs uppercase tracking-widest text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="faqs" className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-cyan-400/20 bg-slate-900/60 p-10">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Frequently asked insights.</h2>
            <p className="mt-4 text-base text-slate-300">
              Your operations team needs answers, not paperwork. We maintain a concierge onboarding experience from specification through commissioning.
            </p>
            <Link
              href="#consultation"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-300"
            >
              Talk to an engineer
            </Link>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/5 bg-slate-900/40 p-8">
            {faqs.map((faq) => (
              <div key={faq.question} className="space-y-2">
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-6 text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <section
        id="consultation"
        className="relative isolate overflow-hidden bg-gradient-to-br from-cyan-500 via-sky-500 to-blue-700 py-20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.35),transparent_60%)]" />
        <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 text-center text-slate-900">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-950/70">
            Schedule A System Audit
          </p>
          <h2 className="text-balance text-3xl font-semibold sm:text-4xl">
            See how AquaPulse X transforms the way your teams move water.
          </h2>
          <p className="text-base text-cyan-950/80">
            Complete a 30-minute remote assessment and receive a tailored performance model, carbon impact report, and implementation plan within 48 hours.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="mailto:hello@aquapulsex.com?subject=AquaPulse%20X%20Consultation"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Reserve Your Slot
            </Link>
            <Link
              href="tel:+18005551234"
              className="inline-flex items-center gap-2 rounded-full bg-white/20 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white/30"
            >
              Call +1 (800) 555-1234
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950/80 py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-slate-200">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-cyan-400/10 text-sm font-semibold text-cyan-300 ring-1 ring-cyan-300/20">
              AP
            </span>
            <div>
              <p className="font-semibold text-white">AquaPulse Labs</p>
              <p>Precision Water Systems • Seattle & Singapore</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="#features" className="transition hover:text-white">
              Product
            </Link>
            <Link href="#solutions" className="transition hover:text-white">
              Industries
            </Link>
            <Link href="#consultation" className="transition hover:text-white">
              Contact
            </Link>
            <p className="text-xs text-slate-500">© {new Date().getFullYear()} AquaPulse Labs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
