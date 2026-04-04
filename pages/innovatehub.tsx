// pages/innovatehub.tsx

import * as React from "react";
import Head from "next/head";
import Link from "next/link";
import Layout from "@/components/Layout";
import { siteConfig } from "@/lib/siteConfig";
import { BrandCard } from "@/components/BrandCard";
import {
  ArrowRight,
  ChevronRight,
  Layers3,
  Scale,
  Target,
} from "lucide-react";

const earlyAccessForm = "/forms/early-access.html";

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

const AOF_URL =
  siteConfig.socialLinks.find((link) => link.label === "Abraham of London")
    ?.href || AOF_BASE;

const baseSiteUrl =
  (typeof siteConfig.siteUrl === "string" && siteConfig.siteUrl.trim()) ||
  AOF_BASE;

const canonicalUrl = `${baseSiteUrl.replace(/\/$/, "")}/innovatehub`;

export default function InnovateHub(): JSX.Element {
  const year = new Date().getFullYear();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "InnovateHub",
    url: canonicalUrl,
    parentOrganization: {
      "@type": "Organization",
      name: siteConfig.author,
      url: AOF_URL,
    },
    sameAs:
      Array.isArray(siteConfig.socialLinks) && siteConfig.socialLinks.length
        ? siteConfig.socialLinks.map((link) => link.href)
        : [],
    description:
      "InnovateHub helps founders build durable products and services with strategy, ethics, and disciplined execution — part of the Abraham of London ecosystem.",
  };

  return (
    <>
      <Head>
        <title>InnovateHub — Abraham of London Ventures</title>
        <meta
          name="description"
          content="A serious build-space for founders and operators who want strategic clarity, disciplined execution, and principled venture design."
        />
        <meta
          property="og:title"
          content="InnovateHub — Abraham of London Ventures"
        />
        <meta
          property="og:description"
          content="Build for longevity: strategy, ethics, and disciplined execution under the Abraham of London ecosystem."
        />
        <meta property="og:type" content="website" />
        <meta name="theme-color" content="#0b1020" />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="icon" href="/assets/social/innovatehub.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <Layout title="InnovateHub — Abraham of London Ventures">
        <main className="min-h-screen bg-[linear-gradient(180deg,#040404_0%,#0b1020_38%,#050608_100%)] text-white">
          <section className="relative overflow-hidden border-b border-white/8">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-[-10%] top-[-18%] h-[660px] w-[980px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,169,106,0.11)_0%,rgba(201,169,106,0.035)_28%,transparent_74%)] blur-[120px]" />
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

            <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-32 md:pb-20 md:pt-36">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.34em] text-amber-300/75">
                An Abraham of London venture
              </p>

              <section className="grid gap-10 md:grid-cols-[1.08fr_0.92fr] md:items-center">
                <div className="max-w-2xl space-y-5">
                  <h1 className="font-serif text-4xl font-light leading-[0.95] tracking-[-0.04em] text-cream md:text-5xl lg:text-6xl">
                    InnovateHub
                  </h1>

                  <p className="text-base leading-relaxed text-gray-300 md:text-lg">
                    A serious build-space for founders, operators, and institutions
                    who want to turn conviction into ventures that can survive
                    pressure without surrendering their integrity.
                  </p>

                  <p className="text-sm text-gray-300 md:text-base">
                    If you are building something that must make sense
                    commercially, ethically, and structurally — this is where the
                    work gets clarified, tightened, and made fit for reality.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4">
                    <Link
                      href={earlyAccessForm}
                      className="rounded-full bg-softGold px-7 py-3 text-sm font-semibold text-black shadow-xl shadow-softGold/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
                    >
                      Request access
                    </Link>
                    <Link
                      href="/innovatehub/about"
                      className="rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
                    >
                      Read the about page
                    </Link>
                  </div>

                  <p className="mt-3 text-xs uppercase tracking-[0.2em] text-gray-400">
                    No hype. No founder theatre. Just serious work.
                  </p>
                </div>

                <aside className="w-full rounded-[30px] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/60 backdrop-blur-sm">
                  <div className="rounded-[22px] bg-black/25 p-4">
                    <img
                      src="/assets/logos/innovatehub-logo-full.jpg"
                      alt="InnovateHub logo by Abraham of London"
                      className="h-auto w-full max-w-xs"
                    />
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-gray-300">
                    <p>
                      Part of the{" "}
                      <span className="font-semibold text-softGold">
                        Abraham of London
                      </span>{" "}
                      ecosystem.
                    </p>
                    <p>
                      Works alongside{" "}
                      <span className="font-semibold">Alomarada</span> for
                      institutional advisory and{" "}
                      <span className="font-semibold">Endureluxe</span> as an
                      embodied proof layer.
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-softGold/80">
                      {year} • Strategy • Ethics • Execution
                    </p>
                  </div>
                </aside>
              </section>
            </div>
          </section>

          <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
            <section className="space-y-8">
              <div className="max-w-3xl">
                <h2 className="font-serif text-3xl font-semibold text-cream md:text-4xl">
                  What InnovateHub is actually for
                </h2>
                <p className="mt-3 text-base text-gray-300 md:text-lg">
                  Not a content farm. Not a founder vanity platform. A working
                  room for people who want to build something that still makes
                  sense ten years from now.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <article className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6 text-sm text-gray-200 shadow-xl shadow-black/50">
                  <Target className="mb-4 h-5 w-5 text-softGold" />
                  <h3 className="font-serif text-xl font-semibold text-cream">
                    Strategic clarity
                  </h3>
                  <p className="mt-3">
                    Positioning, offers, sequencing, and judgment that stop you
                    chasing every opportunity and anchor you to the ones that
                    matter.
                  </p>
                </article>

                <article className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6 text-sm text-gray-200 shadow-xl shadow-black/50">
                  <Layers3 className="mb-4 h-5 w-5 text-softGold" />
                  <h3 className="font-serif text-xl font-semibold text-cream">
                    Disciplined execution
                  </h3>
                  <p className="mt-3">
                    Playbooks, cadences, and operating rhythms that turn intent
                    into compounding progress rather than emotional overwork.
                  </p>
                </article>

                <article className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6 text-sm text-gray-200 shadow-xl shadow-black/50">
                  <Scale className="mb-4 h-5 w-5 text-softGold" />
                  <h3 className="font-serif text-xl font-semibold text-cream">
                    Ethics & legacy
                  </h3>
                  <p className="mt-3">
                    Products and systems that respect people, markets, and the
                    mandate behind the work — not just the appetite of the moment.
                  </p>
                </article>
              </div>
            </section>

            <section className="mt-20">
              <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-cream md:text-4xl">
                    The Abraham of London family
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-gray-300 md:text-base">
                    InnovateHub does not stand alone. It plugs into a broader
                    architecture of narrative, advisory, venture-building, and
                    durable proof.
                  </p>
                </div>
                <Link
                  href={EXTERNAL_ROUTES.ventures}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-softGold hover:text-amber-200"
                >
                  View all ventures
                </Link>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {Array.isArray(siteConfig.ventures) &&
                  siteConfig.ventures.map((venture) => (
                    <BrandCard key={venture.title} {...venture} />
                  ))}
              </div>
            </section>

            <section className="mt-20 rounded-[32px] border border-softGold/30 bg-gradient-to-br from-forest/70 via-deepCharcoal to-black p-10 text-center shadow-2xl shadow-black/70">
              <h3 className="font-serif text-2xl font-semibold text-cream md:text-3xl">
                Build something that does not flinch when the market does.
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-100 md:text-base">
                Early cohorts will remain small, serious, and accountable. If
                you want environment, standards, and structure rather than empty
                enthusiasm, this room was built for you.
              </p>

              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href={earlyAccessForm}
                  className="inline-flex items-center justify-center rounded-full bg-softGold px-8 py-3 text-sm font-semibold text-black shadow-xl shadow-softGold/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Request access
                </Link>

                <Link
                  href="/innovatehub/about"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm font-semibold text-cream transition hover:bg-white/10"
                >
                  Learn more
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </div>

              <p className="mt-3 text-[0.7rem] uppercase tracking-[0.2em] text-softGold/80">
                {year} • No hype. Just work.
              </p>
            </section>

            <section className="mt-16 text-center">
              <Link
                href={AOF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-gray-300 transition hover:text-white"
              >
                Return to Abraham of London
                <ArrowRight className="h-4 w-4" />
              </Link>
            </section>
          </div>
        </main>
      </Layout>
    </>
  );
}