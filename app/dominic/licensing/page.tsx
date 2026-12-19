import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  Crosshair,
  Cuboid,
  GitCompareArrows,
  HardHat,
  Home,
  Plane,
  ShieldCheck,
  ScanSearch,
  Sparkles,
  Waypoints,
} from "lucide-react";
import DominicBrandLockup from "@/components/dominic/DominicBrandLockup";
import DominicMascotImage from "@/components/dominic/DominicMascotImage";

export const metadata: Metadata = {
  title: "DOMINIC | The Software Behind Every DOM Mission",
  description:
    "DOMINIC is the operations software DOM built to plan, fly, process, and deliver every drone mission to one standard — mission briefings, maps, measurements, AI-reviewed findings, and client-ready reports.",
  alternates: { canonical: "/dominic/licensing" },
  openGraph: {
    title: "DOMINIC | The Software Behind Every DOM Mission",
    description:
      "Every DOM mission runs on DOMINIC: planned to SOP, flown to plan, processed into maps and 3D, reviewed by AI and people, and delivered as client-ready reports.",
    url: "https://droneopsman.com/dominic/licensing",
    siteName: "Drone Operation Management",
    type: "website",
  },
};

const capabilities = [
  {
    icon: Waypoints,
    title: "Mission Briefing",
    copy: "Every mission starts with the same package: site, airspace, SOP, capture plan, and safety checks — before the aircraft leaves the ground.",
  },
  {
    icon: Crosshair,
    title: "Capture Planner",
    copy: "Guided, repeatable capture paths for roofs, buildings, facades, stockpiles, and corridors, so the next flight matches the last one.",
  },
  {
    icon: Cuboid,
    title: "Maps + 3D",
    copy: "Flight imagery becomes orthomosaics, elevation models, point clouds, 3D models, and measurements you can check.",
  },
  {
    icon: ScanSearch,
    title: "AI-Reviewed Findings",
    copy: "AI screens inspection photos and flags likely issues. A person confirms every finding before it reaches a report.",
  },
  {
    icon: GitCompareArrows,
    title: "Change Tracking",
    copy: "Coming next: re-fly the same programmed mission and DOMINIC outlines what changed since the last flight, with AI review of each change.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance + Safety",
    copy: "Mission records, airspace, aircraft, pilot qualifications, insurance, and audit history stay attached to every job.",
  },
];

const audiences = [
  ["Roofing Contractors", "Measured roof maps and documented condition without sending a crew up a ladder."],
  ["Insurance Restoration", "Before-and-after documentation, findings, and reports that hold up when a claim is reviewed."],
  ["Construction Teams", "Repeat progress flights with maps, measurements, and a record of what changed week to week."],
  ["Property Managers", "Scheduled roof and site checks with a running history for every building."],
  ["Solar + Infrastructure", "Structured capture and findings for arrays, lines, and right-of-way."],
  ["DOM Pilots", "The same planning, capture, and delivery workflow on every mission you fly for DOM."],
];

const plans = [
  {
    kicker: "DOM CLIENTS",
    title: "Client Portal",
    price: "Included",
    suffix: "with every DOM mission",
    copy: "Hire DOM for a mission and your maps, measurements, findings, and reports are delivered through DOMINIC. No software to buy or learn.",
    items: ["Mission status and records", "Orthomosaic, 3D, and measurements", "Reviewed findings and photos", "Client-ready reports", "Project history for each site"],
    cta: "Request a Mission",
    href: "/request-mission",
    featured: true,
  },
  {
    kicker: "DOM PILOT BENEFIT",
    title: "DOMINIC Premium",
    price: "Included",
    suffix: "with a DOM Pilot subscription",
    copy: "Pilots who fly for DOM run every mission in DOMINIC. An active DOM Pilot subscription includes the premium tools at no extra software charge.",
    items: ["Mission briefings and SOPs", "Projects, mapping, and processing", "Maps, 3D, measurements, and exports", "AI-reviewed inspection workflow", "Access follows your active pilot subscription"],
    cta: "Fly for DOM",
    href: "/fly-for-dom",
  },
  {
    kicker: "FREE",
    title: "Capture Planner",
    price: "$0",
    suffix: "free profile",
    copy: "Any pilot can create a free DOMINIC profile and use the Capture Planner to plan cleaner, repeatable missions. Existing free profiles keep their access.",
    items: ["Free DOMINIC profile", "Manual Capture Planner", "Basic mission planning and saved plans", "View-only sample workspace", "Path to flying for DOM"],
    cta: "Create Free Profile",
    href: "/dominic/signup",
  },
  {
    kicker: "OTHER OPERATORS + TEAMS",
    title: "Waitlist",
    price: "Not yet",
    suffix: "available",
    copy: "DOMINIC isn't sold as standalone software right now. We're proving it on DOM's own missions first. Join the list to hear when outside operator and team access opens.",
    items: ["Notified when access opens", "First look at Change Tracking", "No commitment"],
    cta: "Join the Waitlist",
    href: "mailto:ops@droneopsman.com?subject=DOMINIC%20Waitlist",
  },
];

const faqs = [
  [
    "Can I buy DOMINIC as standalone software?",
    "Not right now. DOMINIC is the system DOM uses to run and deliver its own missions. Outside operator and team access will open later — join the waitlist to hear first.",
  ],
  [
    "What do DOM clients get?",
    "Every DOM mission is delivered through DOMINIC: maps, measurements, 3D, reviewed findings, photos, and a client-ready report, kept together as a history for each site.",
  ],
  [
    "Is DOMINIC Premium included for subscribed DOM pilots?",
    "Yes. An active DOM Pilot subscription includes DOMINIC Premium at no extra charge. Free profiles keep the Capture Planner and basic planning.",
  ],
  [
    "Does DOMINIC do live AR overlays during the flight?",
    "No. DOMINIC works after the flight: AI screens the uploaded photos and people confirm the findings. Live, in-flight views are a later step and are shown only as labeled simulations today.",
  ],
  [
    "What is Change Tracking?",
    "Coming next. DOM re-flies the same programmed mission, DOMINIC lines the new map up with the earlier one, outlines what changed, and has AI and a reviewer check each change. How small a change it can catch depends on flight height — lower flights see finer detail.",
  ],
  [
    "Can I explore without signing in?",
    "Yes. The sample workspace is view-only, uses fictional data, and needs no account. Open Explore DOMINIC on the homepage.",
  ],
];

function DominicWord() {
  return (
    <span
      aria-label="DOMINIC"
      className="inline-flex items-baseline whitespace-nowrap font-saira font-black tracking-[.015em]"
    >
      <span className="text-white">DOM</span>
      <span className="font-semibold text-[#F45A1E]">INIC</span>
    </span>
  );
}

export default function DominicLicensingPage() {
  return (
    <div className="bg-[#070b0f] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090d11]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1536px] items-center justify-between gap-6 px-6 lg:px-10">
          <Link href="/" className="flex items-center">
            <Image src="/brand/dom-lockup-horizontal.png" alt="DOM — Drone Operation Management" width={156} height={46} priority />
          </Link>
          <nav className="hidden items-center gap-7 text-[11px] font-bold text-white/70 lg:flex">
            <a href="#platform" className="transition hover:text-white">DOMINIC</a>
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#industries" className="transition hover:text-white">Who It Serves</a>
            <a href="#licensing" className="border-b-2 border-[#F45A1E] pb-5 pt-5 text-white">Access</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
            <Link href="/about" className="transition hover:text-white">About</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/dominic/demo" className="hidden rounded-md border border-white/15 px-4 py-2 text-[11px] font-black text-white sm:inline-flex">Explore Demo</Link>
            <Link href="/request-mission" className="inline-flex items-center gap-2 rounded-md bg-[#F45A1E] px-4 py-2 text-[11px] font-black text-black">
              Request a Mission <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative min-h-[720px] overflow-hidden border-b border-[#F45A1E]/45">
        <Image
          src="/images/construction-aerial.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#070b0f_0%,rgba(7,11,15,.96)_35%,rgba(7,11,15,.62)_68%,rgba(7,11,15,.3)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,15,.1),rgba(7,11,15,.2)_55%,#070b0f_100%)]" />
        <div className="absolute inset-0 opacity-[.18] [background-image:linear-gradient(rgba(244,90,30,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(244,90,30,.12)_1px,transparent_1px)] [background-size:40px_40px]" />

        <div className="relative mx-auto grid min-h-[720px] max-w-[1536px] items-center gap-0 px-6 py-12 lg:grid-cols-[.82fr_1.18fr] lg:px-10">
          <div className="relative z-20 max-w-[650px]">
            <div className="mb-7">
              <DominicBrandLockup size="md" />
            </div>

            <div className="mb-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-[.2em] text-white/60">
              <span className="h-[2px] w-6 bg-[#F45A1E]" />
              Plan <span className="text-[#F45A1E]">/</span> Fly <span className="text-[#F45A1E]">/</span> Process <span className="text-[#F45A1E]">/</span> Review <span className="text-[#F45A1E]">/</span> Deliver
            </div>

            <h1 className="text-5xl font-black leading-[.94] tracking-[-.055em] sm:text-6xl lg:text-[86px]">
              Behind every
              <br />
              DOM mission
              <span className="sr-only"> — </span>
              <br />
              <DominicWord />
            </h1>

            <p className="mt-5 max-w-[650px] text-lg font-semibold leading-7 text-white/82">
              The operations software DOM built to run every mission to one standard — from briefing to flight to client-ready report.
            </p>
            <p className="mt-2 text-sm font-bold tracking-[.02em] text-white/48">
              Same perspective. Higher purpose.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/request-mission"
                className="inline-flex items-center gap-2 rounded-md bg-[#F45A1E] px-6 py-3 text-sm font-black text-black transition hover:bg-[#ff7338]"
              >
                Request a Mission <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dominic/demo"
                className="inline-flex items-center gap-2 rounded-md border border-[#F45A1E]/70 bg-black/35 px-6 py-3 text-sm font-black text-white backdrop-blur-sm transition hover:bg-[#F45A1E]/10"
              >
                See DOMINIC in Action
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-black uppercase tracking-[.08em] text-white/60">
              {["Built by DOM", "Human-reviewed AI", "Every mission documented"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#F45A1E]" /> {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 hidden min-h-[650px] lg:block">
            <div className="absolute inset-x-[-2%] bottom-[-30px] top-[-5px]">
              <DominicMascotImage priority className="object-contain object-bottom drop-shadow-[0_32px_60px_rgba(0,0,0,.72)]" />
            </div>

            <div className="absolute right-[2%] top-[5%] h-[150px] w-[270px] overflow-hidden rounded-2xl border border-white/10 bg-black/35 shadow-2xl">
              <Image src="/images/drone-operation-safety.png" alt="Professional drone operation" fill sizes="270px" className="object-cover object-center opacity-85" />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#070b0f]/40" />
            </div>

            <div className="absolute right-[2%] top-[31%] max-w-[220px] rotate-[-5deg] text-right font-saira text-2xl font-black uppercase leading-[1.05] tracking-[-.03em] text-white">
              One standard.
              <br />
              Every
              <br />
              mission.
              <div className="ml-auto mt-3 h-[3px] w-28 bg-[#F45A1E]" />
            </div>

            <div className="absolute bottom-[9%] right-[1%] rounded-xl border border-white/10 bg-black/55 p-4 backdrop-blur-md">
              <div className="text-[9px] font-black uppercase tracking-[.16em] text-[#F45A1E]">FOR DOM CLIENTS</div>
              <div className="mt-1 text-sm font-black">Maps, findings, and reports in one place.</div>
              <div className="mt-1 text-[11px] text-white/55">Included with every DOM mission.</div>
            </div>
          </div>
        </div>
      </section>

      <section id="platform" className="border-b border-white/10 bg-[#0b1117]">
        <div className="mx-auto grid max-w-[1536px] lg:grid-cols-[300px_1fr]">
          <div className="border-b border-white/10 p-7 lg:border-b-0 lg:border-r">
            <div className="mb-3 h-[3px] w-7 bg-[#F45A1E]" />
            <h2 className="font-saira text-3xl font-black uppercase leading-[.96]">
              One system,
              <br />
              mission to
              <br />
              delivery
            </h2>
            <p className="mt-5 text-sm leading-6 text-white/58">
              DOMINIC is how DOM keeps every job consistent: the same briefing, the same capture plan,
              the same review, and the same deliverables — whoever flies it.
            </p>
            <Link
              href="/dominic/demo"
              target="_blank"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#F45A1E] px-5 py-3 text-xs font-black text-black"
            >
              See DOMINIC in Action <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative min-h-[520px] overflow-hidden p-4 sm:p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(244,90,30,.13),transparent_34%)]" />
            <div className="relative rounded-[18px] border border-white/20 bg-[#101821] p-2 shadow-2xl shadow-black/50">
              <div className="rounded-[13px] border border-white/10 bg-[#0b1117] p-3">
                <div className="flex items-center justify-between border-b border-white/10 px-2 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="scale-[.78] origin-left">
                      <DominicBrandLockup size="sm" showTagline={false} compact />
                    </div>
                    <div className="hidden text-[9px] font-black uppercase tracking-[.12em] text-white/40 sm:block">Operations Workspace</div>
                  </div>
                  <div className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[8px] font-black uppercase tracking-[.1em] text-emerald-300">
                    Connected
                  </div>
                </div>

                <div className="mt-3 grid gap-3 xl:grid-cols-[132px_1fr_176px]">
                  <div className="space-y-1">
                    {["Dashboard", "Briefing", "Capture", "Process", "Map & 3D", "Findings", "Changes", "Deliver", "Compliance", "Reports"].map((item, i) => (
                      <div
                        key={item}
                        className={`rounded-md px-3 py-2 text-[9px] font-bold ${
                          i === 0 ? "bg-[#F45A1E] text-black" : "bg-white/[.04] text-white/58"
                        }`}
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="min-w-0">
                    <div className="mb-3 grid grid-cols-2 gap-2 md:grid-cols-5">
                      {[
                        ["Plan", "Mission planning"],
                        ["Fly", "Guidance"],
                        ["Process", "Data processing"],
                        ["Review", "AI + human"],
                        ["Deliver", "Share"],
                      ].map(([a, b], i) => (
                        <div key={a} className={`rounded-lg border p-3 ${i === 0 ? "border-[#F45A1E] bg-[#F45A1E]/12" : "border-white/10 bg-white/[.03]"}`}>
                          <div className="text-[10px] font-black">{a}</div>
                          <div className="mt-1 text-[8px] leading-3 text-white/42">{b}</div>
                        </div>
                      ))}
                    </div>

                    <div className="relative h-[260px] overflow-hidden rounded-xl border border-white/10">
                      <Image src="/images/construction-aerial.jpg" alt="DOMINIC mapping workspace preview" fill sizes="60vw" className="object-cover opacity-72" />
                      <div className="absolute inset-0 bg-black/25" />
                      <div className="absolute inset-[18%_15%_22%_18%] border-2 border-[#F45A1E]">
                        <span className="absolute -top-6 right-0 rounded bg-[#F45A1E] px-2 py-1 text-[8px] font-black text-black">
                          Site Area 42.6 ac
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 rounded-md border border-white/10 bg-black/65 px-3 py-2 text-[9px] font-bold text-white/75 backdrop-blur">
                        Mission Plan · 3D Capture · 12 Waypoints
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/[.025] p-3">
                    <div className="text-[10px] font-black">Mission Details</div>
                    <div className="mt-3 space-y-3">
                      {[
                        ["Images", "342"],
                        ["GSD", "2.1 cm/pixel"],
                        ["Est. Time", "18 min"],
                        ["Battery", "2 batteries"],
                        ["Status", "Within limits"],
                      ].map(([a, b]) => (
                        <div key={a} className="flex justify-between gap-3 border-b border-white/8 pb-2 text-[9px]">
                          <span className="text-white/35">{a}</span>
                          <span className="font-bold text-white/75">{b}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 rounded-lg border border-[#F45A1E]/25 bg-[#F45A1E]/8 p-3">
                      <Sparkles className="h-4 w-4 text-[#F45A1E]" />
                      <div className="mt-2 text-[9px] font-black">Capture path optimized</div>
                      <div className="mt-1 text-[8px] leading-4 text-white/45">Coverage, overlap, distance, and safety constraints considered.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-b border-white/10 bg-[#090e13]">
        <div className="mx-auto grid max-w-[1536px] lg:grid-cols-[260px_1fr]">
          <div className="border-b border-white/10 p-7 lg:border-b-0 lg:border-r">
            <div className="mb-3 h-[3px] w-7 bg-[#F45A1E]" />
            <h2 className="font-saira text-3xl font-black uppercase leading-[.96]">
              Built for
              <br />
              DOM missions.
            </h2>
            <p className="mt-4 text-sm leading-6 text-white/50">
              What runs behind every DOM job today, plus Change Tracking coming next.
            </p>
          </div>

          <div className="grid gap-px bg-white/10 sm:grid-cols-2 xl:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, copy }) => (
              <div key={title} className="bg-[#0d1319] p-6">
                <Icon className="h-7 w-7 text-[#F45A1E]" />
                <h3 className="mt-5 font-saira text-lg font-black">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/48">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="border-b border-white/10 bg-[#080c10]">
        <div className="mx-auto grid max-w-[1536px] lg:grid-cols-[260px_1fr]">
          <div className="border-b border-white/10 p-7 lg:border-b-0 lg:border-r">
            <div className="mb-3 h-[3px] w-7 bg-[#F45A1E]" />
            <h2 className="font-saira text-3xl font-black uppercase leading-[.96]">
              Who DOMINIC
              <br />
              delivers for
            </h2>
            <p className="mt-4 text-sm leading-6 text-white/50">
              DOM&apos;s clients, and the pilots who fly for DOM.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-3">
            {audiences.map(([title, copy], index) => {
              const icons = [Home, ShieldCheck, HardHat, Building2, BarChart3, Plane];
              const Icon = icons[index];
              return (
                <div key={title} className="border-b border-white/10 p-6 sm:border-r">
                  <Icon className="h-6 w-6 text-[#F45A1E]" />
                  <h3 className="mt-4 font-saira text-lg font-black">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/48">{copy}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="licensing" className="scroll-mt-24 border-b border-white/10 bg-[#0b1016]">
        <div className="mx-auto grid max-w-[1536px] lg:grid-cols-[300px_1fr]">
          <div className="border-b border-white/10 p-7 lg:border-b-0 lg:border-r">
            <div className="mb-3 h-[3px] w-7 bg-[#F45A1E]" />
            <h2 className="font-saira text-3xl font-black uppercase leading-[.96]">
              How to get
              <br />
              DOMINIC
            </h2>
            <p className="mt-4 text-sm leading-6 text-white/50">
              DOMINIC comes with DOM&apos;s work. It isn&apos;t sold on its own yet.
            </p>
          </div>

          <div className="grid gap-3 p-5 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <div
                key={plan.title}
                className={`relative flex min-h-[470px] flex-col rounded-xl border p-5 ${
                  plan.featured
                    ? "border-[#F45A1E] bg-[linear-gradient(180deg,rgba(244,90,30,.18),#111820_34%)] shadow-2xl shadow-[#F45A1E]/10"
                    : "border-white/14 bg-[#0c1218]"
                }`}
              >
                {plan.featured ? (
                  <div className="absolute inset-x-0 top-0 rounded-t-xl bg-[#F45A1E] py-1 text-center text-[8px] font-black uppercase tracking-[.12em] text-black">
                    Most Common
                  </div>
                ) : null}

                <div className={plan.featured ? "pt-4" : ""}>
                  <div className="text-[9px] font-black uppercase tracking-[.14em] text-[#F45A1E]">{plan.kicker}</div>
                  <h3 className="mt-2 font-saira text-xl font-black">{plan.title}</h3>
                  <div className="mt-4 flex items-end gap-2">
                    <div className="font-saira text-3xl font-black">{plan.price}</div>
                    <div className="pb-1 text-[10px] font-bold text-white/40">{plan.suffix}</div>
                  </div>
                  <p className="mt-4 min-h-[90px] text-sm leading-6 text-white/48">{plan.copy}</p>
                </div>

                <div className="mt-5 flex-1 space-y-0">
                  {plan.items.map((item) => (
                    <div key={item} className="flex items-start gap-2 border-t border-white/10 py-3 text-xs font-bold text-white/70">
                      <Check className="mt-[1px] h-4 w-4 shrink-0 text-[#F45A1E]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {plan.href.startsWith("/") ? (
                  <Link
                    href={plan.href}
                    className={`mt-5 inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-xs font-black ${
                      plan.featured ? "bg-[#F45A1E] text-black" : "border border-[#F45A1E]/70 text-white"
                    }`}
                  >
                    {plan.cta} <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <a
                    href={plan.href}
                    className={`mt-5 inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-xs font-black ${
                      plan.featured ? "bg-[#F45A1E] text-black" : "border border-[#F45A1E]/70 text-white"
                    }`}
                  >
                    {plan.cta} <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="border-b border-white/10 bg-[#f2f3f4] text-[#10151b]">
        <div className="mx-auto grid max-w-[1536px] gap-px bg-black/10 md:grid-cols-4">
          {[
            ["BUILT BY DOM", "Made by a working drone operation, around real missions."],
            ["ONE STANDARD", "Same briefing, capture plan, review, and deliverables on every job."],
            ["HUMAN-REVIEWED AI", "AI flags likely issues. A person confirms every finding."],
            ["REPEATABLE", "Programmed missions that can be re-flown to see what changed."],
          ].map(([title, copy]) => (
            <div key={title} className="bg-white px-6 py-7">
              <div className="text-[10px] font-black tracking-[.14em] text-[#F45A1E]">{title}</div>
              <p className="mt-2 text-sm font-semibold leading-6 text-black/65">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="border-b border-white/10 bg-[#080c10] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <div className="mb-3 h-[3px] w-7 bg-[#F45A1E]" />
              <h2 className="font-saira text-3xl font-black uppercase">Common questions</h2>
            </div>
            <Link href="/request-mission" className="hidden text-xs font-black text-[#F45A1E] sm:inline-flex sm:items-center sm:gap-2">
              Request a Mission <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {faqs.map(([question, answer]) => (
              <div key={question} className="rounded-lg border border-white/10 bg-[#0d1319] p-5">
                <h3 className="font-saira text-base font-black">{question}</h3>
                <p className="mt-3 text-sm leading-6 text-white/48">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#080c10]">
        <Image
          src="/images/city-night-aerial.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-28"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#080c10_0%,rgba(8,12,16,.78)_52%,rgba(8,12,16,.45)_100%)]" />
        <div className="relative mx-auto grid max-w-[1536px] gap-8 px-6 py-20 lg:grid-cols-[1fr_420px] lg:items-center lg:px-10">
          <div>
            <div className="mb-3 h-[3px] w-7 bg-[#F45A1E]" />
            <h2 className="max-w-[760px] font-saira text-4xl font-black uppercase leading-[.96] sm:text-5xl">
              Built for real
              <br />
              drone operations.
            </h2>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-white/58">
              <span>Mission Briefing</span>
              <span className="text-[#F45A1E]">•</span>
              <span>Maps + 3D</span>
              <span className="text-[#F45A1E]">•</span>
              <span>AI-Reviewed Findings</span>
              <span className="text-[#F45A1E]">•</span>
              <span>Compliance</span>
              <span className="text-[#F45A1E]">•</span>
              <span>Change Tracking (coming next)</span>
            </div>
          </div>

          <div className="rounded-xl border border-white/12 bg-black/55 p-7 backdrop-blur-md">
            <div className="text-[10px] font-black uppercase tracking-[.16em] text-[#F45A1E]">Need a site mapped or inspected?</div>
            <h3 className="mt-3 font-saira text-2xl font-black">
              Hire DOM. Get DOMINIC with it.
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/52">
              Request a mission and your results arrive through DOMINIC. Pilots can fly for DOM and run every job in it.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/request-mission" className="inline-flex items-center gap-2 rounded-md bg-[#F45A1E] px-5 py-3 text-xs font-black text-black">
                Request a Mission <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/fly-for-dom" className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-xs font-black text-white">
                Fly for DOM
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
