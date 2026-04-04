// pages/ventures/index.tsx
import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import * as React from "react";
import {
  ArrowRight,
  Building2,
  PackageCheck,
  Lightbulb,
  Target,
  TrendingUp,
  Users,
  Globe2,
  BookOpen,
  Download,
  Shield,
  ChevronRight,
} from "lucide-react";

import Layout from "@/components/Layout";
import { routes } from "@/lib/siteConfig";

type VentureStatus = "Active" | "In development";

interface Venture {
  name: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  href: string;
  status: VentureStatus;
  focus: string;
  externalLabel?: string;
  tagline?: string;
  isExternal?: boolean;
  signal?: string;
}

const ventures: Venture[] = [
  {
    name: "Abraham of London",
    description:
      "The narrative headquarters: story, philosophy, institutional voice, and the worldview from which every other venture is governed.",
    icon: Users,
    href: routes.home,
    isExternal: false,
    status: "Active",
    focus:
      "Thought leadership, fatherhood, leadership, long-form strategy, and legacy architecture.",
    externalLabel: "Enter main platform",
    tagline: "The intellectual and narrative command centre.",
    signal: "Worldview // Voice // Canon",
  },
  {
    name: "Alomarada",
    description:
      "Strategy and market-entry advisory for institutions operating in complex, emerging, and politically layered markets.",
    icon: Building2,
    href: "https://alomarada.com",
    isExternal: true,
    status: "Active",
    focus:
      "Institutional advisory, market-entry strategy, transaction intelligence, and deal architecture.",
    externalLabel: "Open Alomarada",
    tagline: "Where constraints become leverage.",
    signal: "Advisory // Market Systems",
  },
  {
    name: "InnovateHub",
    description:
      "A serious build-space for founders, operators, and institutions who want strategic clarity, disciplined execution, and ethical backbone at the core of what they build.",
    icon: Lightbulb,
    href: "/innovatehub",
    isExternal: false,
    status: "Active",
    focus:
      "Venture design, founder support, execution systems, practical frameworks, and principled building.",
    externalLabel: "Enter InnovateHub",
    tagline: "Where serious ideas are refined into durable ventures.",
    signal: "Build Room // Execution Discipline",
  },
  {
    name: "Endureluxe",
    description:
      "A premium performance and lifestyle venture built around discipline, sustainable transformation, and durable gear for people who train, build, and endure.",
    icon: PackageCheck,
    href: "https://alomarada.com/endureluxe",
    isExternal: true,
    status: "In development",
    focus:
      "Performance lifestyle, training culture, community-led transformation, and durable performance products.",
    externalLabel: "Preview Endureluxe",
    tagline: "Discipline, durability, and embodied proof.",
    signal: "Performance // Lifestyle // Proof",
  },
];

const statusOrder: VentureStatus[] = ["Active", "In development"];

const VenturesPage: NextPage = () => {
  return (
    <Layout title="Ventures">
      <Head>
        <title>Ventures | Abraham of London</title>
        <meta
          name="description"
          content="A disciplined ecosystem of ventures built around one mandate: principled work that carries weight, survives pressure, and outlives the cycle."
        />
      </Head>

      <main className="min-h-screen bg-black text-white">
        <section className="relative overflow-hidden border-b border-white/8">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[#040404]" />
            <div className="absolute left-[-8%] top-[-18%] h-[700px] w-[980px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,169,106,0.10)_0%,rgba(201,169,106,0.04)_28%,rgba(201,169,106,0.012)_50%,transparent_74%)] blur-[120px]" />
            <div className="absolute right-[-5%] top-[8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0.014)_30%,transparent_72%)] blur-[120px]" />
            <div className="absolute inset-y-0 left-[7%] hidden w-px bg-gradient-to-b from-transparent via-white/[0.045] to-transparent xl:block" />
            <div className="absolute inset-y-0 right-[7%] hidden w-px bg-gradient-to-b from-transparent via-white/[0.03] to-transparent xl:block" />
            <div
              className="absolute inset-0 opacity-[0.022]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.05) 0.5px, transparent 0.5px), linear-gradient(to bottom, rgba(255,255,255,0.04) 0.5px, transparent 0.5px)",
                backgroundSize: "110px 110px",
              }}
            />
            <div className="absolute inset-0 aol-grain opacity-[0.012]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-32 lg:px-12 lg:pb-20 lg:pt-40">
            <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-12 bg-gradient-to-r from-[#C9A96A]/60 to-transparent" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.34em] text-amber-300/75">
                    Ecosystem Overview
                  </span>
                </div>

                <h1 className="font-serif text-5xl font-light leading-[0.92] tracking-[-0.055em] text-white md:text-7xl lg:text-[6rem]">
                  One vision,
                  <span className="block italic text-amber-100/92">
                    multiple expressions.
                  </span>
                </h1>

                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/64">
                  This is not a random portfolio. It is a governed ecosystem:
                  narrative, advisory, venture design, and embodied proof — each
                  venture carrying a different portion of the same mandate.
                </p>

                <div className="mt-10 grid max-w-4xl grid-cols-2 gap-7 md:grid-cols-4">
                  <div className="border-l border-white/10 pl-4">
                    <div className="text-2xl font-light tracking-tight text-white">
                      {ventures.length}
                    </div>
                    <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.26em] text-white/34">
                      Total ventures
                    </div>
                  </div>
                  <div className="border-l border-white/10 pl-4">
                    <div className="text-2xl font-light tracking-tight text-white">
                      {ventures.filter((v) => v.status === "Active").length}
                    </div>
                    <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.26em] text-white/34">
                      Active
                    </div>
                  </div>
                  <div className="border-l border-white/10 pl-4">
                    <div className="text-2xl font-light tracking-tight text-white">
                      {ventures.filter((v) => v.status === "In development").length}
                    </div>
                    <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.26em] text-white/34">
                      In development
                    </div>
                  </div>
                  <div className="border-l border-white/10 pl-4">
                    <div className="text-2xl font-light tracking-tight text-white">
                      1
                    </div>
                    <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.26em] text-white/34">
                      Governing mandate
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[30px] border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5">
                  <Shield className="h-3.5 w-3.5 text-amber-300/80" />
                  <span className="font-mono text-[8px] uppercase tracking-[0.28em] text-white/38">
                    Reading the system
                  </span>
                </div>

                <div className="space-y-5 text-sm leading-relaxed text-white/58">
                  <div className="flex items-start gap-3">
                    <Target className="mt-0.5 h-4 w-4 text-amber-300/70" />
                    <p>
                      Start with <span className="text-white/85">Abraham of London</span> for
                      the worldview and intellectual frame.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <TrendingUp className="mt-0.5 h-4 w-4 text-emerald-400/80" />
                    <p>
                      Move to <span className="text-white/85">InnovateHub</span> if you are
                      actively building and need sharper structure.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe2 className="mt-0.5 h-4 w-4 text-blue-300/80" />
                    <p>
                      Engage <span className="text-white/85">Alomarada</span> where the work
                      becomes institutional, commercial, or market-facing.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <PackageCheck className="mt-0.5 h-4 w-4 text-purple-300/80" />
                    <p>
                      Watch <span className="text-white/85">Endureluxe</span> as the embodied
                      proof layer develops.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
          {statusOrder.map((status) => {
            const group = ventures.filter((v) => v.status === status);
            if (!group.length) return null;

            return (
              <section key={status} className="mb-14 last:mb-0">
                <div className="mb-8 flex items-end justify-between gap-6">
                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <span className="h-px w-10 bg-gradient-to-r from-[#C9A96A]/45 to-transparent" />
                      <span className="font-mono text-[8px] uppercase tracking-[0.32em] text-white/28">
                        {status === "Active" ? "Operating now" : "Under formation"}
                      </span>
                    </div>

                    <h2 className="font-serif text-3xl text-white md:text-4xl">
                      {status === "Active" ? "Active ventures" : "In development"}
                    </h2>
                  </div>

                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.26em] ${
                      status === "Active"
                        ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                        : "border-amber-500/35 bg-amber-500/10 text-amber-200"
                    }`}
                  >
                    {group.length} {group.length === 1 ? "venture" : "ventures"}
                  </span>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {group.map((venture) => {
                    const isExternal =
                      venture.isExternal ?? venture.href.startsWith("http");

                    return (
                      <article
                        key={venture.name}
                        className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-7 transition-all duration-500 hover:border-[#C9A96A]/28 hover:bg-white/[0.045]"
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,169,106,0.07),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.02),transparent_18%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A96A]/24 to-transparent" />

                        <div className="relative">
                          <div className="mb-5 flex items-start justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/20">
                                <venture.icon className="h-5 w-5 text-amber-200/80" />
                              </div>

                              <div>
                                <div className="mb-2 flex flex-wrap items-center gap-2">
                                  <h3 className="font-serif text-2xl text-white">
                                    {venture.name}
                                  </h3>
                                  <span
                                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.24em] ${
                                      venture.status === "Active"
                                        ? "border border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                                        : "border border-amber-500/35 bg-amber-500/10 text-amber-200"
                                    }`}
                                  >
                                    {venture.status}
                                  </span>
                                </div>

                                {venture.tagline ? (
                                  <p className="text-[10px] uppercase tracking-[0.2em] text-amber-300/70">
                                    {venture.tagline}
                                  </p>
                                ) : null}
                              </div>
                            </div>

                            {venture.signal ? (
                              <div className="hidden rounded-full border border-white/10 bg-black/20 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.2em] text-white/34 md:block">
                                {venture.signal}
                              </div>
                            ) : null}
                          </div>

                          <p className="text-[15px] leading-7 text-white/62">
                            {venture.description}
                          </p>

                          <div className="mt-5 border-l border-white/10 pl-4 text-sm text-white/48">
                            <span className="font-semibold text-white/75">Focus: </span>
                            {venture.focus}
                          </div>

                          <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/8 pt-5">
                            <Link
                              href={venture.href}
                              target={isExternal ? "_blank" : undefined}
                              rel={isExternal ? "noopener noreferrer" : undefined}
                              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-[#C9A96A]/28 hover:bg-[#C9A96A]/10 hover:text-amber-50"
                            >
                              {venture.externalLabel ?? "Open venture"}
                              <ArrowRight className="h-4 w-4" />
                            </Link>

                            <div className="hidden items-center gap-2 text-[11px] text-white/28 md:flex">
                              <span>Part of the Abraham of London architecture</span>
                              <ChevronRight className="h-3.5 w-3.5" />
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-12">
          <div className="rounded-[30px] border border-white/10 bg-white/[0.03] p-8 md:p-10">
            <div className="mb-8 text-center">
              <h2 className="font-serif text-3xl text-white md:text-4xl">
                Explore the thinking and tools behind the ecosystem
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-white/56">
                The quickest way to understand the intellectual backbone of the
                work is through the essays and practical materials already in
                motion.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={routes.blog}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-amber-50"
              >
                <BookOpen className="h-4 w-4" />
                Visit the Blog
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href={routes.downloads}
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                <Download className="h-4 w-4" />
                Open Downloads &amp; Playbooks
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default VenturesPage;