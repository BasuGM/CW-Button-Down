export const subscriberTiers = [
  { upTo: 100, price: 0 },
  { upTo: 1_000, price: 9 },
  { upTo: 5_000, price: 29 },
  { upTo: 10_000, price: 79 },
  { upTo: 20_000, price: 139 },
  { upTo: 40_000, price: 239 },
  { upTo: 60_000, price: 319 },
  { upTo: 80_000, price: 379 },
  { upTo: 100_000, price: 459 },
] as const;

export const addOns = [
  { id: "tags", label: "Tagging & segmentation", href: "/features/analytics", threshold: 9 },
  { id: "paid", label: "Paid subscriptions", href: "/features/paid-subscriptions", threshold: 9 },
  { id: "comments", label: "Comments and surveys", href: "/features/comments", threshold: 9 },
  { id: "analytics", label: "Analytics", href: "/features/analytics", threshold: 9 },
  { id: "rss", label: "RSS-to-email support", href: "/features/rss", threshold: 9 },
  { id: "sponsorships", label: "Sponsorships", href: "/features/sponsorships", threshold: 29 },
  { id: "attachments", label: "Email attachments", href: "/features/attachments", threshold: 9 },
  { id: "archives-domain", label: "Archives on a custom domain", href: "/features/archives", threshold: 29 },
  { id: "multiple", label: "Multiple newsletters", href: "/features/multiple-newsletters", threshold: 29 },
  { id: "automations", label: "Automations", href: "/features/automation", threshold: 29 },
  { id: "whitelabel", label: "Whitelabeling", href: "/features/whitelabeling", threshold: 79 },
  { id: "teams", label: "Teams", href: "/features/teams", threshold: 79 },
] as const;

export function priceForSubscribers(count: number) {
  if (count > 100_000) return null;
  const tier = subscriberTiers.find((item) => count <= item.upTo);
  return tier ? tier.price : null;
}
