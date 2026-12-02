/** Confirmed company facts. Change them here and the whole site updates. */
export const site = {
  name: "Quantum Tek Systems Inc",
  shortName: "Quantum Tek Systems",
  business: "IT services and consulting",
  contactName: "Chaturya",
  email: "hr@quantumteksystems.com",
  phone: { display: "+1 409 223 8024", href: "tel:+14092238024" },
  address: {
    street: "268 Pearl Street, Suite 355",
    city: "Beaumont",
    region: "TX",
    postalCode: "77701",
    country: "US",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=268%20Pearl%20Street%2C%20Suite%20355%2C%20Beaumont%2C%20TX%2077701",
  description:
    "Quantum Tek Systems Inc is an IT services and consulting company in Beaumont, Texas. We help organizations plan, build, and update the technology they run on.",
} as const;

/** The live address. Set NEXT_PUBLIC_SITE_URL to change it, for example on a test site. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://quantumteksystems.com").replace(/\/$/, "");
