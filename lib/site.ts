export const featureLinks = [
  { href: "/features/analytics", label: "Analytics" },
  { href: "/features/automation", label: "Automations" },
  { href: "/features/markdown", label: "Editor" },
  { href: "/features/paid-subscriptions", label: "Paid subscriptions" },
  { href: "/features/integrations", label: "Integrations" },
  { href: "/features/api", label: "API" },
  { href: "/features/teams", label: "Teams" },
  { href: "/features/archives", label: "Archives" },
] as const;

export const resourceLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/changelog", label: "Changelog" },
  { href: "/docs", label: "Docs" },
  { href: "/guides", label: "Guides" },
  { href: "/support", label: "Support" },
  { href: "/testimonials", label: "Testimonials" },
] as const;

export const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/features/integrations", label: "Integrations" },
      { href: "/use-cases", label: "Use cases" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/changelog", label: "Changelog" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/support", label: "Customer support" },
      { href: "/climate", label: "Climate" },
      { href: "/stack", label: "Open source" },
      { href: "/brand", label: "Brand guidelines" },
      { href: "/kudos", label: "Kudos" },
    ],
  },
  {
    title: "Alternatives",
    links: [
      { href: "/alternatives/substack", label: "Substack" },
      { href: "/alternatives/mailchimp", label: "Mailchimp" },
      { href: "/alternatives/beehiiv", label: "Beehiiv" },
      { href: "/alternatives", label: "View all" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/newsletter-book", label: "The Newsletter Book" },
      { href: "/docs", label: "Docs" },
      { href: "/status", label: "Status" },
      { href: "/guides", label: "Guides" },
    ],
  },
] as const;

export const searchLinks: { href: string; label: string }[] = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/register", label: "Sign up" },
  { href: "/login", label: "Log in" },
  ...featureLinks,
  ...resourceLinks,
  ...footerColumns.flatMap((column) => [...column.links]),
].filter(
  (link, index, all) => all.findIndex((item) => item.href === link.href) === index,
);

const reservedRoutes = new Set(["/", "/pricing", "/login", "/register"]);

const extraInteriorPaths = [
  "/blog/clive-thompson",
  "/features/attachments",
  "/features/comments",
  "/features/concierge-migration",
  "/features/custom-domain",
  "/features/for/businesses",
  "/features/for/creators",
  "/features/multiple-newsletters",
  "/features/privacy",
  "/features/rss",
  "/features/sponsorships",
  "/features/whitelabeling",
  "/privacy",
  "/terms",
] as const;

export const interiorPaths = [
  ...new Set(
    [...searchLinks.map((link) => link.href), ...extraInteriorPaths].filter(
      (href) => !reservedRoutes.has(href),
    ),
  ),
];
