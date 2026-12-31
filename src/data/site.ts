/** Facts and links used on more than one page. Every value was already public on the site. */
export const site = {
  name: 'Cross Ledger',
  legalName: 'Cross Ledger LLC',
  url: 'https://crossledger.net',
  email: 'fedesapuppo@crossledger.net',
  phone: '+1 (512) 677-1745',
  phoneUrl: 'tel:+15126771745',
  whatsappUrl: 'https://wa.me/15126771745',
  instagram: 'https://www.instagram.com/crossledger.accountants/',
  bookingUrl: 'https://calendly.com/fedesapuppo/30min',
  bookingLabel: 'Book a 30-minute discovery call',
  assessmentUrl: 'https://assessment.crossledger.net',
} as const;

export const salaryRanges = {
  'Part-time': '$800-$1,800/month',
  'Full-time': '$1,500-$3,500/month',
} as const;

export const tools = [
  'QuickBooks',
  'Xero',
  'NetSuite',
  'Stripe',
  'Shopify',
  'Gusto',
  'Bill.com',
  'Excel / Google Sheets',
  'Slack',
] as const;

export const mainNav = [
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/vetting.html', label: 'How We Vet' },
  { href: '/accounting-firms/', label: 'For Accounting Firms' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/about.html', label: 'About' },
] as const;

export const legalNav = [
  { href: '/privacy.html', label: 'Privacy Policy' },
  { href: '/terms.html', label: 'Terms of Service' },
  { href: '/disclaimer.html', label: 'Disclaimer' },
] as const;

/** Canonical path of every page. The sitemap and the tests read this list. */
export const pagePaths = [
  '/',
  '/accounting-firms/',
  '/vetting.html',
  '/about.html',
  '/faq.html',
  '/book/',
  '/careers/',
  '/terms.html',
  '/privacy.html',
  '/disclaimer.html',
] as const;

export type PagePath = (typeof pagePaths)[number];
