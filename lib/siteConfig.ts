// lib/siteConfig.ts

import { getVentureUrl } from "@/lib/utils";

// -----------------------------------------------------------------------------
// 1. TYPE DEFINITIONS
// -----------------------------------------------------------------------------

export type SocialLink = {
  href: string;
  label: string;
  icon: string;
  external?: boolean;
  color?: string;
};

export type Venture = {
  initials: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  muted?: boolean;
  themeColor?: string;
  status?: "active" | "emerging" | "development" | "legacy";
  category?: "advisory" | "product" | "community" | "media";
  featured?: boolean;
};

export type RouteId =
  | "home"
  | "about"
  | "innovatehubAbout"
  | "ventures"
  | "contact"
  | "thankYou";

export interface RouteConfig {
  id: RouteId;
  path: string;
  label?: string;
}

export type SiteConfig = {
  title: string;
  author: string;
  description: string;
  siteUrl: string;
  socialLinks: SocialLink[];
  gaMeasurementId?: string | null;
  email: string;
  ogImage: string;
  twitterImage: string;
  authorImage: string;
  ventures: Venture[];
  themeBackground: string;
  keywords: string[];
  language: string;
  locale: string;
  timezone: string;
  copyright: string;
  foundingYear: number;
  brand: {
    name: string;
    tagline: string;
    mission: string;
    values: string[];
  };
  routes: Record<RouteId, RouteConfig>;
  getPageTitle: (pageTitle?: string) => string;
};

// -----------------------------------------------------------------------------
// 2. CONFIGURATION VALUES
// -----------------------------------------------------------------------------

const BASE_TITLE = "InnovateHub";

const getSiteUrl = (): string => {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.URL) return process.env.URL;
  if (process.env.DEPLOY_PRIME_URL) return process.env.DEPLOY_PRIME_URL;
  return "https://innovatehub.abrahamoflondon.org";
};

const SITE_URL = getSiteUrl().replace(/\/+$/, "");

const AOF_URL = getVentureUrl(
  "AOF_URL",
  "https://www.abrahamoflondon.org"
).replace(/\/+$/, "");

const INNOVATEHUB_URL = getVentureUrl(
  "INNOVATEHUB_URL",
  "https://innovatehub.abrahamoflondon.org"
).replace(/\/+$/, "");

const ALOMARADA_URL = getVentureUrl(
  "ALOMARADA_URL",
  "https://alomarada.com"
).replace(/\/+$/, "");

const ENDURELUXE_URL = getVentureUrl(
  "ENDURELUXE_URL",
  "https://alomarada.com/endureluxe"
).replace(/\/+$/, "");

const buildPageTitle = (pageTitle?: string): string => {
  const base = BASE_TITLE;
  if (!pageTitle || typeof pageTitle !== "string") return base;
  return `${pageTitle} | ${base}`;
};

export const siteConfig = {
  title: BASE_TITLE,
  author: "Abraham of London",
  description:
    "InnovateHub is a serious build-space for founders, leaders, and institutions who want strategic clarity, disciplined execution, and principled venture design.",

  siteUrl: SITE_URL,

  socialLinks: [
    {
      href: "mailto:info@abrahamoflondon.org",
      label: "Email",
      icon: "/assets/images/social/email.svg",
      external: false,
      color: "#DB4437",
    },
    {
      href: "tel:+442086225909",
      label: "Phone",
      icon: "/assets/images/social/phone.svg",
      external: false,
      color: "#0077B5",
    },
    {
      href: "https://www.linkedin.com/in/abraham-adaramola-06630321/",
      label: "LinkedIn",
      icon: "/assets/images/social/linkedin.svg",
      external: true,
      color: "#0A66C2",
    },
    {
      href: "https://x.com/AbrahamAda48634",
      label: "X",
      icon: "/assets/images/social/twitter.svg",
      external: true,
      color: "#000000",
    },
    {
      href: "https://www.facebook.com/share/1MRrKpUzMG/",
      label: "Facebook",
      icon: "/assets/images/social/facebook.svg",
      external: true,
      color: "#1877F2",
    },
    {
      href: "https://wa.me/447496334022",
      label: "WhatsApp",
      icon: "/assets/images/social/whatsapp.svg",
      external: true,
      color: "#25D366",
    },
    {
      href: AOF_URL,
      label: "Abraham of London",
      icon: "",
      external: true,
      color: "#002E6E",
    },
  ] as const,

  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || null,
  email: "info@abrahamoflondon.org",
  ogImage: "/assets/images/social/og-image.jpg",
  twitterImage: "/assets/images/social/twitter-image.webp",
  authorImage: "/assets/images/profile/abraham-of-london.jpg",

  themeBackground: "#0b1020",

  ventures: [
    {
      initials: "IH",
      title: "InnovateHub",
      description:
        "A serious build-space for founders, leaders, and institutions who want clear thinking, disciplined execution, and integrity at the core of what they build.",
      href: INNOVATEHUB_URL,
      cta: "You’re here",
      muted: true,
      themeColor: "#174b35",
      status: "active",
      category: "advisory",
      featured: true,
    },
    {
      initials: "AØL",
      title: "Abraham of London",
      description:
        "The narrative headquarters: worldview, thought leadership, fatherhood, strategy, and legacy work across the wider ecosystem.",
      href: AOF_URL,
      cta: "Visit Abraham of London",
      themeColor: "#002E6E",
      status: "active",
      category: "media",
      featured: true,
    },
    {
      initials: "AL",
      title: "Alomarada",
      description:
        "Business advisory, market-entry strategy, and institutional guidance for complex and emerging markets.",
      href: ALOMARADA_URL,
      cta: "Visit Alomarada",
      themeColor: "#D35400",
      status: "active",
      category: "advisory",
      featured: true,
    },
    {
      initials: "EL",
      title: "Endureluxe",
      description:
        "A community-driven fitness and lifestyle venture built around disciplined training, sustainable health, and durable performance culture.",
      href: ENDURELUXE_URL,
      cta: "Explore Endureluxe",
      themeColor: "#5C6A72",
      status: "development",
      category: "product",
      featured: false,
    },
  ] as const,

  keywords: [
    "InnovateHub",
    "Abraham of London",
    "venture building",
    "strategic clarity",
    "disciplined execution",
    "innovation consulting",
    "ethical entrepreneurship",
    "founder support",
    "business strategy",
    "leadership",
    "Alomarada",
    "Endureluxe",
  ],

  language: "en-GB",
  locale: "en_GB",
  timezone: "Europe/London",
  copyright: `© ${new Date().getFullYear()} InnovateHub. All rights reserved.`,
  foundingYear: 2025,

  brand: {
    name: "InnovateHub",
    tagline: "Where serious ideas mature into enduring ventures",
    mission:
      "To help founders, leaders, and institutions build durable ventures through strategic clarity, disciplined execution, and principled standards.",
    values: [
      "Truth before tactics",
      "Strategic discipline",
      "Reality-based design",
      "Ethical execution",
      "Legacy mindset",
      "Sustainable impact",
    ],
  },

  routes: {
    home: {
      id: "home",
      path: "/",
      label: "Home",
    },
    about: {
      id: "about",
      path: "/about",
      label: "About",
    },
    innovatehubAbout: {
      id: "innovatehubAbout",
      path: "/innovatehub/about",
      label: "InnovateHub About",
    },
    ventures: {
      id: "ventures",
      path: "/ventures",
      label: "Ventures",
    },
    contact: {
      id: "contact",
      path: "/contact",
      label: "Contact",
    },
    thankYou: {
      id: "thankYou",
      path: "/thank-you",
      label: "Thank You",
    },
  } satisfies Record<RouteId, RouteConfig>,

  getPageTitle: buildPageTitle,
} satisfies SiteConfig;

// -----------------------------------------------------------------------------
// 3. HELPER FUNCTIONS
// -----------------------------------------------------------------------------

function normalisePath(raw: string): string {
  const s = String(raw || "").trim();
  if (!s) return "/";
  const withLead = s.startsWith("/") ? s : `/${s}`;
  if (withLead === "/") return "/";
  return withLead.replace(/\/+$/, "");
}

export function getRoutePath(id: RouteId): string {
  const cfg = siteConfig.routes[id];
  if (!cfg) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.warn(`[siteConfig] Unknown route id: ${id as string}`);
    }
    return "/";
  }
  return normalisePath(cfg.path);
}

export function internalHref(target: RouteId | string): string {
  if (
    typeof target === "string" &&
    (siteConfig.routes as Record<string, RouteConfig>)[target]
  ) {
    return getRoutePath(target as RouteId);
  }

  if (typeof target === "string") {
    if (
      target.startsWith("/") ||
      target.startsWith("#") ||
      target.startsWith("mailto:") ||
      target.startsWith("tel:") ||
      /^https?:\/\//.test(target)
    ) {
      return target.startsWith("http") ? target : normalisePath(target);
    }

    return normalisePath(`/${target}`);
  }

  return getRoutePath(target);
}

export function absUrl(path: string | RouteId): string {
  const href = typeof path === "string" ? internalHref(path) : getRoutePath(path);
  if (/^https?:\/\//.test(href)) return href;
  if (
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return href;
  }
  return `${siteConfig.siteUrl}${href === "/" ? "" : href}`;
}

export function getPageTitle(pageTitle?: string): string {
  return buildPageTitle(pageTitle);
}

export function isActiveRoute(
  currentPath: string,
  target: RouteId | string
): boolean {
  const targetPath = internalHref(target);
  const normalizedCurrent = normalisePath(currentPath);

  if (targetPath === "/") {
    return normalizedCurrent === "/";
  }

  return normalizedCurrent.startsWith(targetPath);
}

export const absUrlLegacy = (path: string): string =>
  `${siteConfig.siteUrl}${path.startsWith("/") ? "" : "/"}${path}`;

export const getVenture = (slug: string): Venture | undefined => {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase();
  return siteConfig.ventures.find(
    (venture) =>
      venture.initials.toLowerCase() === normalized ||
      venture.title.toLowerCase().includes(normalized)
  );
};

export const getFeaturedVentures = (): readonly Venture[] =>
  siteConfig.ventures.filter((venture) => venture.featured === true);

export const getActiveVentures = (): readonly Venture[] =>
  siteConfig.ventures.filter((venture) => venture.status === "active");

export const getVenturesByCategory = (
  category: NonNullable<Venture["category"]>
): readonly Venture[] =>
  siteConfig.ventures.filter((venture) => venture.category === category);

export const getVenturesByStatus = (
  status: NonNullable<Venture["status"]>
): readonly Venture[] =>
  siteConfig.ventures.filter((venture) => venture.status === status);

export const getSocialLink = (label: string): SocialLink | undefined =>
  siteConfig.socialLinks.find((link) => link.label === label);

export const getPrimaryContact = (): { email: string; phone: string } => {
  const phoneLink = siteConfig.socialLinks.find(
    (link) => link.label === "Phone"
  );
  return {
    email: siteConfig.email,
    phone: phoneLink?.href.replace("tel:", "") || "+442086225909",
  };
};

export const shouldOpenExternally = (link: SocialLink): boolean =>
  link.external === true;

export const validateVenture = (venture: Venture): boolean =>
  Boolean(
    venture.title &&
      venture.description &&
      venture.href &&
      venture.cta &&
      venture.initials
  );

export const routes = {
  home: siteConfig.routes.home.path,
  about: siteConfig.routes.about.path,
  innovatehubAbout: siteConfig.routes.innovatehubAbout.path,
  ventures: siteConfig.routes.ventures.path,
  contact: siteConfig.routes.contact.path,
  thankYou: siteConfig.routes.thankYou.path,
} as const;

export default siteConfig;