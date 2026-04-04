// pages/index.tsx
import Head from "next/head";
import Link from "next/link";
import * as React from "react";
import {
  Moon,
  SunMedium,
  ArrowRight,
  BookOpen,
  Users,
  Target,
  Star,
  Shield,
} from "lucide-react";

import Layout from "@/components/Layout";
import { siteConfig, getFeaturedVentures } from "@/lib/siteConfig";
import { BrandCard } from "@/components/BrandCard";

type FeaturedPost = {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
};

const AOF_BASE =
  process.env.NEXT_PUBLIC_AOF_BASE_URL || "https://www.abrahamoflondon.org";

const EXTERNAL_ROUTES = {
  home: `${AOF_BASE}`,
  blog: `${AOF_BASE}/blog`,
  books: `${AOF_BASE}/books`,
  downloads: `${AOF_BASE}/downloads`,
  ventures: `${AOF_BASE}/ventures`,
  about: `${AOF_BASE}/about`,
  post: (slug: string) => `${AOF_BASE}/${slug.replace(/^\/+/, "")}`,
};

const FEATURED_POSTS: FeaturedPost[] = [
  {
    slug: "when-the-storm-finds-you",
    title: "When the Storm Finds You",
    excerpt:
      "Life’s deepest storms don’t wait for your consent. What you build before the rain determines if you’ll still be standing after it passes.",
    tag: "Resilience",
  },
  {
    slug: "lessons-from-noah",
    title: "Lessons from Noah – Fathers Who Listen, Hear, and Build",
    excerpt:
      "Noah was a listener, a builder, and a father. Patterns for today’s man who still believes in covenant and consequence.",
    tag: "Fatherhood",
  },
];

export default function Home(): JSX.Element {
  const [isDark, setIsDark] = React.useState(true);
  const [mounted, setMounted] = React.useState(false);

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
      <Layout title={siteConfig.title}>
        <div className="min-h-screen bg-gray-100" />
      </Layout>
    );
  }

  const featuredVentures = getFeaturedVentures();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author,
    url: siteConfig.siteUrl,
    description: siteConfig.description,
    sameAs: (siteConfig.socialLinks || []).map((link) => link.href),
    knowsAbout: siteConfig.keywords,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.brand.name,
    },
  };

  const shellClass = isDark
    ? "min-h-screen bg-[linear-gradient(180deg,#040404_0%,#0b1020_40%,#050608_100%)] text-cream"
    : "min-h-screen bg-[linear-gradient(180deg,#f8f7f2_0%,#eef3f9_46%,#ffffff_100%)] text-ink";

  const cardClass = isDark
    ? "border-white/10 bg-white/[0.04] hover:border-softGold/30 hover:bg-white/[0.08] backdrop-blur-sm"
    : "border-lightGrey bg-white hover:border-forest/30 hover:shadow-xl";

  const primaryButtonClass = isDark
    ? "bg-softGold text-deepCharcoal hover:bg-softGold/90 shadow-lg hover:shadow-softGold/25"
    : "bg-forest text-cream hover:bg-forest/90 shadow-lg hover:shadow-forest/25";

  const secondaryButtonClass = isDark
    ? "border-white/20 bg-transparent text-cream hover:bg-white/10"
    : "border-lightGrey bg-white text-ink hover:bg-warmWhite";

  return (
    <>
      <Head>
        <title>
          {siteConfig.title} — {siteConfig.brand.tagline}
        </title>
        <meta name="description" content={siteConfig.description} />
        <meta property="og:title" content={siteConfig.title} />
        <meta property="og:description" content={siteConfig.description} />
        <meta property="og:type" content="website" />
        <meta name="theme-color" content={isDark ? "#0b1020" : "#f8f7f2"} />
        <link rel="canonical" href={siteConfig.siteUrl} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <Layout title={siteConfig.title}>
        <div className={shellClass}>
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-[-10%] top-[-18%] h-[680px] w-[980px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,169,106,0.10)_0%,rgba(201,169,106,0.035)_28%,transparent_74%)] blur-[120px]" />
            <div className="absolute right-[-6%] top-[10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0.014)_30%,transparent_72%)] blur-[120px]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
            <div className="mb-12 flex items-start justify-between gap-4">
              <div>
                <p
                  className={`text-sm font-semibold uppercase tracking-[0.2em] ${
                    isDark ? "text-softGold/80" : "text-forest/80"
                  }`}
                >
                  Strategic Stewardship
                </p>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-sm transition-all ${
                  isDark
                    ? "border-white/15 bg-white/5 text-cream hover:bg-white/10"
                    : "border-lightGrey bg-white text-ink hover:bg-warmWhite"
                }`}
                aria-label="Toggle light/dark mode"
              >
                {isDark ? (
                  <>
                    <SunMedium className="h-4 w-4" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>

            <header className="py-16 text-center">
              <div className="mb-5 flex justify-center">
                <span
                  className={`h-px w-14 ${
                    isDark ? "bg-softGold/60" : "bg-forest/40"
                  }`}
                />
              </div>

              <div className="mb-8 flex justify-center">
                <div
                  className={`${
                    isDark ? "bg-white/[0.04]" : "bg-forest/5"
                  } rounded-[28px] border border-white/10 p-8`}
                >
                  <h1 className="font-serif text-5xl font-light tracking-tight md:text-7xl">
                    Abraham{" "}
                    <span
                      className={`mt-2 block italic ${
                        isDark ? "text-softGold" : "text-forest"
                      }`}
                    >
                      of London
                    </span>
                  </h1>
                </div>
              </div>

              <p
                className={`mx-auto mt-8 max-w-4xl text-2xl leading-relaxed md:text-3xl ${
                  isDark ? "text-gray-200" : "text-deepCharcoal"
                }`}
              >
                {siteConfig.brand.tagline}
                <span
                  className={`mt-4 block text-lg md:text-xl ${
                    isDark ? "text-gray-300" : "text-slate-600"
                  }`}
                >
                  {siteConfig.brand.mission}
                </span>
              </p>

              <div className="mt-12 flex flex-wrap justify-center gap-4">
                <Link
                  href="/about"
                  className={`transform rounded-full px-8 py-4 font-bold transition-all duration-200 hover:-translate-y-1 hover:scale-105 ${primaryButtonClass}`}
                >
                  <BookOpen className="mr-2 inline h-5 w-5" />
                  Our Story
                </Link>
                <Link
                  href="/ventures"
                  className={`transform rounded-full border px-8 py-4 font-bold transition-all duration-200 hover:-translate-y-0.5 ${secondaryButtonClass}`}
                >
                  Explore Ventures
                </Link>
              </div>
            </header>

            <section className="mt-24">
              <div className="mb-16 text-center">
                <h2
                  className={`mb-6 font-serif text-4xl font-bold ${
                    isDark ? "text-cream" : "text-deepCharcoal"
                  }`}
                >
                  Our Guiding Principles
                </h2>
                <p
                  className={`mx-auto max-w-2xl text-lg ${
                    isDark ? "text-gray-300" : "text-slate-700"
                  }`}
                >
                  Every venture, partnership, and initiative is built on
                  foundational convictions rather than fashionable noise.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {siteConfig.brand.values.map((value, index) => (
                  <div
                    key={value}
                    className={`transform rounded-[24px] border p-8 text-center transition-all duration-300 hover:-translate-y-2 ${cardClass}`}
                  >
                    <div
                      className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl p-3 ${
                        isDark ? "bg-softGold/10" : "bg-forest/10"
                      }`}
                    >
                      {index === 0 && (
                        <Shield
                          className={
                            isDark
                              ? "h-6 w-6 text-softGold"
                              : "h-6 w-6 text-forest"
                          }
                        />
                      )}
                      {index === 1 && (
                        <Target
                          className={
                            isDark
                              ? "h-6 w-6 text-softGold"
                              : "h-6 w-6 text-forest"
                          }
                        />
                      )}
                      {index === 2 && (
                        <Users
                          className={
                            isDark
                              ? "h-6 w-6 text-softGold"
                              : "h-6 w-6 text-forest"
                          }
                        />
                      )}
                      {index > 2 && (
                        <Star
                          className={
                            isDark
                              ? "h-6 w-6 text-softGold"
                              : "h-6 w-6 text-forest"
                          }
                        />
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-bold">{value}</h3>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-24">
              <div className="mb-16 text-center">
                <h2
                  className={`mb-6 font-serif text-4xl font-bold ${
                    isDark ? "text-cream" : "text-deepCharcoal"
                  }`}
                >
                  Strategic Ventures
                </h2>
                <p
                  className={`mx-auto max-w-2xl text-lg ${
                    isDark ? "text-gray-300" : "text-slate-700"
                  }`}
                >
                  A governed portfolio of initiatives designed for long-term
                  weight.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {featuredVentures.map((venture) => (
                  <BrandCard
                    key={venture.title}
                    {...venture}
                    theme={isDark ? "dark" : "light"}
                  />
                ))}
              </div>

              <div className="mt-12 text-center">
                <Link
                  href="/ventures"
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-all ${secondaryButtonClass}`}
                >
                  View All Ventures
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </section>

            <section
              className={`mt-24 rounded-[30px] border p-12 ${
                isDark
                  ? "border-white/10 bg-white/[0.04]"
                  : "border-lightGrey bg-white shadow-2xl"
              }`}
            >
              <div className="grid items-center gap-12 md:grid-cols-2">
                <div>
                  <h2
                    className={`mb-6 font-serif text-4xl font-bold ${
                      isDark ? "text-cream" : "text-deepCharcoal"
                    }`}
                  >
                    Thought Leadership
                  </h2>
                  <p
                    className={`mb-6 text-lg leading-relaxed ${
                      isDark ? "text-gray-300" : "text-slate-700"
                    }`}
                  >
                    Essays, frameworks, and reflections on fatherhood,
                    leadership, legacy, resilience, and the work of building
                    what endures.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href={EXTERNAL_ROUTES.blog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`rounded-full px-6 py-3 font-semibold transition-all ${primaryButtonClass}`}
                    >
                      Read the Blog
                    </Link>
                    <Link
                      href={EXTERNAL_ROUTES.books}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`rounded-full border px-6 py-3 font-semibold transition-all ${secondaryButtonClass}`}
                    >
                      Explore Books
                    </Link>
                  </div>
                </div>

                <div
                  className={`rounded-[24px] p-8 ${
                    isDark ? "bg-white/[0.04]" : "bg-forest/5"
                  }`}
                >
                  <BookOpen
                    className={`mx-auto mb-4 h-16 w-16 ${
                      isDark ? "text-softGold" : "text-forest"
                    }`}
                  />
                  <p
                    className={`text-sm uppercase tracking-widest ${
                      isDark ? "text-softGold" : "text-forest"
                    }`}
                  >
                    Latest Insights
                  </p>

                  <div className="mt-4 space-y-4 text-left">
                    {FEATURED_POSTS.map((post) => (
                      <Link
                        key={post.slug}
                        href={EXTERNAL_ROUTES.post(post.slug)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-xl bg-black/5 p-3 text-sm transition hover:bg-black/10 dark:bg-black/40 dark:hover:bg-black/60"
                      >
                        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-softGold">
                          {post.tag}
                        </p>
                        <p
                          className={`mt-1 font-serif text-base ${
                            isDark ? "text-cream" : "text-deepCharcoal"
                          }`}
                        >
                          {post.title}
                        </p>
                        <p
                          className={`mt-1 text-xs ${
                            isDark ? "text-gray-300" : "text-slate-700"
                          }`}
                        >
                          {post.excerpt}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-24 text-center">
              <h2
                className={`mb-6 font-serif text-4xl font-bold ${
                  isDark ? "text-cream" : "text-deepCharcoal"
                }`}
              >
                Begin the conversation
              </h2>
              <p
                className={`mx-auto mb-8 max-w-2xl text-lg ${
                  isDark ? "text-gray-300" : "text-slate-700"
                }`}
              >
                Whether you are exploring partnership, seeking strategic
                guidance, or simply recognising the same pattern, the dialogue
                is welcome.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className={`transform rounded-full px-8 py-4 font-bold transition-all duration-200 hover:-translate-y-1 hover:scale-105 ${primaryButtonClass}`}
                >
                  Get in Touch
                </Link>
                <Link
                  href="/about"
                  className={`rounded-full border px-8 py-4 font-bold transition-all duration-200 ${secondaryButtonClass}`}
                >
                  Learn More
                </Link>
              </div>
            </section>
          </div>
        </div>
      </Layout>
    </>
  );
}