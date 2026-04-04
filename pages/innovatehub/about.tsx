// pages/innovatehub/about.tsx
import * as React from "react";
import Head from "next/head";
import Link from "next/link";
import Layout from "@/components/Layout";
import { getPageTitle } from "@/lib/siteConfig";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Layers3,
  Moon,
  Scale,
  SunMedium,
  Target,
} from "lucide-react";

const AOF_BASE =
  process.env.NEXT_PUBLIC_AOF_BASE_URL || "https://www.abrahamoflondon.org";

const EXTERNAL_ROUTES = {
  home: `${AOF_BASE}`,
  blog: `${AOF_BASE}/blog`,
  downloads: `${AOF_BASE}/downloads`,
  books: `${AOF_BASE}/books`,
  ventures: `${AOF_BASE}/ventures`,
  about: `${AOF_BASE}/about`,
};

const PRINCIPLES = [
  {
    title: "Truth Before Tactics",
    description:
      "We fix fundamentals before we chase scale. Confusion cannot be optimised.",
  },
  {
    title: "Reality-Based Design",
    description:
      "We build for real markets, real people, and real constraints — not pitch-deck fantasies.",
  },
  {
    title: "Data-Informed Wisdom",
    description:
      "We respect numbers, but we refuse to outsource judgement to them.",
  },
  {
    title: "Purposeful Adversity",
    description:
      "We turn scars into strategy. Hard experience becomes disciplined advantage.",
  },
  {
    title: "Legacy Mindset",
    description:
      "We optimise for work that can outlive applause, not for a passing cycle.",
  },
];

const ECOSYSTEM = [
  {
    name: "Abraham of London",
    description: "The narrative layer: philosophy, story, and lens.",
    active: false,
  },
  {
    name: "Alomarada",
    description:
      "Strategic advisory and market-entry architecture for institutions.",
    active: false,
  },
  {
    name: "InnovateHub",
    description:
      "The build room where ideas are tested, clarified, refined, and launched.",
    active: true,
  },
  {
    name: "Endureluxe",
    description:
      "An embodied proof-point: durable performance, discipline, and lived standards.",
    active: false,
  },
];

const InnovateHubAboutPage = (): JSX.Element => {
  const rawTitle = "About InnovateHub";
  const pageTitle = getPageTitle(rawTitle);

  const [isDark, setIsDark] = React.useState(true);
  const [mounted, setMounted] = React.useState(false);
  const [showOrigin, setShowOrigin] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem("aof-theme");
      if (stored === "light" || stored === "dark") {
        setIsDark(stored === "dark");
        return;
      }
      const prefersDark = window.matchMedia?.(
        "(prefers-color-scheme: dark)",
      ).matches;
      setIsDark(prefersDark);
    } catch {
      // ignore localStorage errors
    }
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("aof-theme", next ? "dark" : "light");
      } catch {
        // ignore localStorage errors
      }
      return next;
    });
  };

  if (!mounted) {
    return (
      <Layout title={rawTitle}>
        <div className="min-h-screen bg-gray-100" />
      </Layout>
    );
  }

  const shellClass = isDark
    ? "min-h-screen bg-[linear-gradient(180deg,#040404_0%,#0b1220_45%,#07090d_100%)] text-slate-100"
    : "min-h-screen bg-[linear-gradient(180deg,#f8f7f2_0%,#f1f5f9_48%,#ffffff_100%)] text-slate-900";

  const cardClass = isDark
    ? "border-white/10 bg-white/[0.04] text-slate-200 shadow-xl backdrop-blur-sm"
    : "border-slate-200 bg-white text-slate-700 shadow-sm";

  const primaryTextClass = isDark ? "text-slate-100" : "text-slate-900";
  const secondaryTextClass = isDark ? "text-slate-300" : "text-slate-700";
  const accentTextClass = isDark ? "text-amber-300" : "text-blue-700";
  const accentBorderClass = isDark ? "border-amber-400" : "border-blue-700";

  return (
    <Layout title={rawTitle}>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content="InnovateHub transforms serious ideas into durable ventures through strategic clarity, disciplined execution, and principled support."
        />
        <meta name="theme-color" content={isDark ? "#0b1220" : "#f8f7f2"} />
      </Head>

      <main className={shellClass}>
        <section className="relative overflow-hidden border-b border-white/8">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-[-10%] top-[-18%] h-[640px] w-[980px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,169,106,0.10)_0%,rgba(201,169,106,0.035)_28%,transparent_74%)] blur-[120px]" />
            <div className="absolute right-[-6%] top-[10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0.015)_30%,transparent_72%)] blur-[120px]" />
            <div
              className="absolute inset-0 opacity-[0.022]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.05) 0.5px, transparent 0.5px), linear-gradient(to bottom, rgba(255,255,255,0.04) 0.5px, transparent 0.5px)",
                backgroundSize: "110px 110px",
              }}
            />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 lg:px-8 lg:pb-16">
            <div className="mb-10 flex items-start justify-between gap-4">
              <div>
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.24em] sm:text-sm ${accentTextClass}`}
                >
                  Strategic Innovation • Principled Execution
                </p>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-sm transition-all ${
                  isDark
                    ? "border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/[0.07]"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }`}
                aria-label="Toggle light/dark mode"
              >
                {isDark ? (
                  <>
                    <SunMedium className="h-4 w-4" />
                    <span>Light mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4" />
                    <span>Dark mode</span>
                  </>
                )}
              </button>
            </div>

            <header className="max-w-4xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-12 bg-gradient-to-r from-[#C9A96A]/55 to-transparent" />
                <span
                  className={`font-mono text-[9px] uppercase tracking-[0.34em] ${accentTextClass}`}
                >
                  About InnovateHub
                </span>
              </div>

              <h1
                className={`font-serif text-4xl font-light leading-[0.95] tracking-[-0.04em] md:text-6xl ${primaryTextClass}`}
              >
                Where serious ideas mature into enduring ventures.
              </h1>

              <p
                className={`mt-6 max-w-3xl text-lg leading-relaxed md:text-xl ${secondaryTextClass}`}
              >
                InnovateHub is not a content lounge, a founder vanity project,
                or another decorative community. It is a build-space for
                founders, leaders, and institutions who want clear thinking,
                disciplined execution, and integrity at the core of what they
                build.
              </p>
            </header>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <section className={`mb-12 rounded-[28px] border p-6 md:p-7 ${cardClass}`}>
            <div className="grid items-start gap-6 text-sm md:grid-cols-3 md:text-base">
              <div>
                <h3
                  className={`mb-2 text-xs font-semibold uppercase tracking-wide ${secondaryTextClass}`}
                >
                  In 15 seconds
                </h3>
                <p className={secondaryTextClass}>
                  We help serious builders turn conviction into ventures that
                  can survive pressure without surrendering their values.
                </p>
              </div>
              <div>
                <h3
                  className={`mb-2 text-xs font-semibold uppercase tracking-wide ${secondaryTextClass}`}
                >
                  Built for
                </h3>
                <ul className={`space-y-1 ${secondaryTextClass}`}>
                  <li>• Founders in complex markets</li>
                  <li>• Leaders stewarding high-trust work</li>
                  <li>• Builders tired of hype without backbone</li>
                </ul>
              </div>
              <div>
                <h3
                  className={`mb-2 text-xs font-semibold uppercase tracking-wide ${secondaryTextClass}`}
                >
                  What changes
                </h3>
                <ul className={`space-y-1 ${secondaryTextClass}`}>
                  <li>• Less noise, more clarity</li>
                  <li>• Less theatre, tighter execution</li>
                  <li>• Strategy anchored in integrity</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-14" id="problem">
            <h2
              className={`mb-4 text-2xl font-bold md:text-3xl ${primaryTextClass}`}
            >
              The real obstacle to innovation
            </h2>
            <p className={`mb-4 text-lg ${secondaryTextClass}`}>
              Most ventures do not die for lack of effort. They die under systems
              that quietly reward the wrong things:
            </p>
            <ul
              className={`mb-4 list-disc list-inside space-y-2 ${secondaryTextClass}`}
            >
              <li>Short-term optics instead of durable growth</li>
              <li>Theory from people who have never carried real risk</li>
              <li>Visibility over value, noise over substance</li>
              <li>Cultures that glorify burnout but never teach endurance</li>
            </ul>
            <p className={`text-lg ${secondaryTextClass}`}>
              I have seen this pattern in Nigerian boardrooms distorted by
              politics, UK investment rooms where compelling narratives never
              translated into backing, and purpose-driven spaces that had heart
              but no serious infrastructure.
            </p>
            <p className={`mt-4 text-lg font-semibold ${accentTextClass}`}>
              InnovateHub exists as a counterpoint — a space where conviction,
              capability, and character are treated as inseparable.
            </p>
          </section>

          <section className="mb-14">
            <button
              type="button"
              onClick={() => setShowOrigin((v) => !v)}
              className={`flex w-full items-center justify-between rounded-[24px] border px-5 py-4 text-left ${cardClass}`}
            >
              <div>
                <h2
                  className={`text-xl font-bold md:text-2xl ${primaryTextClass}`}
                >
                  Founder’s note: why InnovateHub had to exist
                </h2>
                <p
                  className={`mt-1 text-sm md:text-base ${secondaryTextClass}`}
                >
                  Years of watching good people and serious ideas get crushed by
                  bad systems forced a choice: adapt to the game — or build a
                  different table.
                </p>
              </div>
              {showOrigin ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </button>

            {showOrigin && (
              <div
                className={`mt-4 rounded-[24px] border p-6 md:p-7 ${cardClass}`}
              >
                <p className={`mb-4 text-lg ${secondaryTextClass}`}>
                  Before InnovateHub had a name, it had already become a
                  pattern: serious ventures trying to grow in environments that
                  rewarded shortcuts; opportunities abandoned because the price
                  of entry was moral compromise; excellent people disappearing
                  because no principled support structure existed around them.
                </p>
                <p className={`mb-4 text-lg ${secondaryTextClass}`}>
                  Eventually the line became clear. Either cooperate with
                  systems that treat people as expendable, or build an
                  alternative for those who refuse to build that way.
                </p>
                <p className={`text-lg font-semibold ${accentTextClass}`}>
                  InnovateHub is that alternative — a working room for people
                  who still believe excellence and integrity belong in the same
                  sentence.
                </p>
              </div>
            )}
          </section>

          <section className="mb-14" id="approach">
            <h2
              className={`mb-6 text-2xl font-bold md:text-3xl ${primaryTextClass}`}
            >
              How we work: three pillars
            </h2>

            <div className="mb-6 grid gap-6 md:grid-cols-3">
              <div
                className={`rounded-[22px] border p-6 transition-shadow hover:shadow-md ${cardClass}`}
              >
                <Target className={`mb-4 h-5 w-5 ${accentTextClass}`} />
                <h3
                  className={`mb-3 text-lg font-bold ${primaryTextClass}`}
                >
                  Strategic clarity
                </h3>
                <p className={`mb-3 text-sm ${secondaryTextClass}`}>
                  We strip away fog and ask the questions most people avoid.
                </p>
                <ul
                  className={`list-disc list-inside space-y-1 text-xs md:text-sm ${secondaryTextClass}`}
                >
                  <li>Who truly benefits if this works?</li>
                  <li>What problem are we actually solving?</li>
                  <li>Can the economics survive contact with reality?</li>
                  <li>Does this still make sense a decade from now?</li>
                </ul>
              </div>

              <div
                className={`rounded-[22px] border p-6 transition-shadow hover:shadow-md ${cardClass}`}
              >
                <Layers3 className={`mb-4 h-5 w-5 ${accentTextClass}`} />
                <h3
                  className={`mb-3 text-lg font-bold ${primaryTextClass}`}
                >
                  Disciplined execution
                </h3>
                <p className={`mb-3 text-sm ${secondaryTextClass}`}>
                  We turn intent into movement with rhythms that survive busy
                  seasons and bad weeks.
                </p>
                <ul
                  className={`list-disc list-inside space-y-1 text-xs md:text-sm ${secondaryTextClass}`}
                >
                  <li>Actionable roadmaps, not decorative decks</li>
                  <li>Clear milestones and honest review</li>
                  <li>Progress within constraints, not perfection in theory</li>
                </ul>
              </div>

              <div
                className={`rounded-[22px] border p-6 transition-shadow hover:shadow-md ${cardClass}`}
              >
                <Scale className={`mb-4 h-5 w-5 ${accentTextClass}`} />
                <h3
                  className={`mb-3 text-lg font-bold ${primaryTextClass}`}
                >
                  Ethical foundation
                </h3>
                <p className={`mb-3 text-sm ${secondaryTextClass}`}>
                  Our worldview is faith-shaped, but our practice is plain: no
                  hidden games.
                </p>
                <ul
                  className={`list-disc list-inside space-y-1 text-xs md:text-sm ${secondaryTextClass}`}
                >
                  <li>Transparent terms and expectations</li>
                  <li>Value creation over exploitation</li>
                  <li>Respect for every stakeholder at the table</li>
                </ul>
              </div>
            </div>
          </section>

          <section
            className={`mb-14 rounded-[28px] p-8 ${
              isDark
                ? "bg-slate-800 text-slate-200"
                : "bg-slate-900 text-white"
            }`}
          >
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Who InnovateHub is for
            </h2>
            <p className="mb-4 text-lg">
              This is not a general-purpose accelerator. It is a working room
              for people who:
            </p>
            <ul className="mb-6 list-disc list-inside space-y-2">
              <li>Want their values and business model to say the same thing</li>
              <li>Have experience, but need sharper strategic scaffolding</li>
              <li>Operate in messy environments and still want work they can respect</li>
              <li>Will not trade integrity for short-term optics</li>
            </ul>
            <div
              className={`mt-4 rounded-xl border p-4 ${
                isDark
                  ? "border-amber-700 bg-amber-900/30"
                  : "border-amber-200 bg-amber-50"
              }`}
            >
              <p
                className={`font-semibold ${
                  isDark ? "text-amber-200" : "text-amber-900"
                }`}
              >
                If you are looking for shortcuts, hype, or polite validation,
                this is probably not your room.
              </p>
              <p
                className={`mt-1 ${
                  isDark ? "text-amber-200" : "text-amber-900"
                }`}
              >
                If you are ready to build with intention, integrity, and a long
                view, you are in the right place.
              </p>
            </div>
          </section>

          <section className="mb-14" id="principles">
            <h2
              className={`mb-4 text-2xl font-bold md:text-3xl ${primaryTextClass}`}
            >
              The InnovateHub operating code
            </h2>
            <p className={`mb-5 text-lg ${secondaryTextClass}`}>
              These are not slogans. They are guardrails.
            </p>
            <div className="space-y-4">
              {PRINCIPLES.map((principle, index) => (
                <div
                  key={principle.title}
                  className={`rounded-r-lg border-l-4 pl-5 py-2 transition-colors ${accentBorderClass} ${
                    isDark ? "hover:bg-slate-800/50" : "hover:bg-blue-50"
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className={`font-mono text-xs ${accentTextClass}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3
                      className={`text-lg font-bold ${primaryTextClass}`}
                    >
                      {principle.title}
                    </h3>
                  </div>
                  <p className={`mt-1 ${secondaryTextClass}`}>
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            className={`mb-16 rounded-[28px] p-8 ${
              isDark ? "bg-slate-800/50" : "bg-blue-50"
            }`}
          >
            <h2
              className={`mb-4 text-2xl font-bold md:text-3xl ${primaryTextClass}`}
            >
              Where InnovateHub sits in the wider work
            </h2>
            <p className={`mb-5 text-lg ${secondaryTextClass}`}>
              InnovateHub is one part of a larger architecture designed to turn
              conviction into durable impact.
            </p>

            <div className="mb-6 grid gap-4 text-sm md:grid-cols-4">
              {ECOSYSTEM.map((item) => (
                <div
                  key={item.name}
                  className={`rounded-xl p-4 ${
                    item.active
                      ? `border-2 ${accentBorderClass} ${cardClass}`
                      : `${cardClass} border`
                  }`}
                >
                  <h3
                    className={`mb-1 font-semibold ${primaryTextClass}`}
                  >
                    {item.name}
                  </h3>
                  <p className={secondaryTextClass}>{item.description}</p>
                </div>
              ))}
            </div>

            <p className={`text-center text-sm font-semibold ${accentTextClass}`}>
              Together, they form a pipeline — from idea, to strategy, to build,
              to embodied reality.
            </p>
          </section>

          <section
            className={`mb-4 rounded-[30px] p-10 text-center ${
              isDark
                ? "bg-gradient-to-r from-slate-800 to-blue-900"
                : "bg-gradient-to-r from-slate-900 to-blue-900"
            } text-white`}
          >
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              If you are carrying a serious idea, you do not have to build alone.
            </h2>

            <p className="mb-3 text-lg text-slate-200">
              Start by immersing yourself in the way we think, then put that
              thinking to work with practical tools.
            </p>

            <p className="mb-8 text-base text-slate-200">
              We do not offer rescue or easy applause. We offer honest
              perspective, strategic clarity, practical frameworks, and serious
              partnership as you build something worth respecting.
            </p>

            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href={EXTERNAL_ROUTES.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-wide shadow-lg transition hover:bg-white/15 md:text-base"
              >
                Read InnovateHub insights
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>

              <Link
                href={EXTERNAL_ROUTES.downloads}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-900/80 px-6 py-3 text-sm font-semibold uppercase tracking-wide shadow-lg transition hover:bg-slate-900 md:text-base"
              >
                Download playbooks &amp; tools
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
};

export default InnovateHubAboutPage;