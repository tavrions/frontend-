// Central company facts and settings. Edit this file to change contact details,
// offices, optional scripts and social or citation links.
// This file is also read by the build scripts (sitemap, meta tags, JSON-LD),
// so keep it free of imports.

export interface Office {
  id: 'lk' | 'us';
  country: string;
  legalName: string;
  streetAddress: string;
  locality: string;
  region: string;
  postalCode: string;
  countryCode: string;
  addressLines: string[];
  phone: string;
  /** Primary = main company contact details (USA). Secondary = Sri Lanka. Based on company locations only. */
  contactRole: 'Primary' | 'Secondary';
}

export interface TeamMember {
  name: string;
  role: string;
  /** Optional LinkedIn profile URL. */
  linkedin?: string;
}

export type SocialIconName = 'linkedin' | 'facebook' | 'x' | 'pinterest' | 'youtube' | 'f6s' | 'crunchbase';

export interface ExternalLink {
  label: string;
  url: string;
  /** Which brand icon to show (src/components/SocialLinks.tsx). */
  icon: SocialIconName;
}

export const siteConfig = {
  siteName: 'Tavrions',
  /** Product name. Used on every button and link that leads to the product page. */
  productName: 'Tavrix',
  domain: 'tavrions.net',
  url: 'https://tavrions.net',
  contactEmail: 'hello@tavrions.net',
  /** The Tavrions application (dashboard sign in). Product page buttons link here. */
  dashboardUrl: 'https://app.tavrions.net',
  /**
   * Website forms are sent to Formspree (formspree.io), which emails each submission.
   * Recipient address and spam settings are managed in the Formspree dashboard.
   */
  forms: {
    /** Contact form (home page Talk to us section and Contact page). */
    contactEndpoint: 'https://formspree.io/f/mgakrjeo',
    /** Footer newsletter sign up. */
    newsletterEndpoint: 'https://formspree.io/f/mkjrklnr',
    /**
     * Google reCAPTCHA v2 checkbox, contact form only. This is the PUBLIC site key.
     * The SECRET key never goes in this code: paste it into Formspree, form mgakrjeo,
     * Settings > CAPTCHA > Custom reCAPTCHA. Empty site key = no reCAPTCHA.
     */
    recaptchaSiteKey: '6Lc3jTEuAAAAAHrvU_WRFiYgUO2M6YZ25XLzvXeh',
  },
  /**
   * Chatwoot live chat. Loaded only after the visitor selects Accept in the cookie
   * banner. The website token is public (it is visible in any page that embeds the
   * widget). Empty websiteToken = chat off.
   */
  chatwoot: {
    baseUrl: 'https://app.chatwoot.com',
    websiteToken: 'f9GxdqhdAFA8Bf3xtJxyFLLZ',
  },
  tagline: 'A clear control room for your cloud records.',
  founder: 'Dilan Jayawardena',
  founderRole: 'Founder',
  /**
   * Team members shown on the About page next to the founder.
   * A member with an empty name is hidden. Fill in the real names and roles.
   */
  team: [
    { name: '', role: '' },
    { name: '', role: '' },
    { name: '', role: '' },
    { name: '', role: '' },
  ] as TeamMember[],
  /** ISO year-month, used in JSON-LD. */
  foundingDate: '2024-09',
  foundingDateLabel: 'September 2024',
  // Primary contact details: the USA office. Secondary: the Sri Lanka office.
  offices: [
    {
      id: 'us',
      country: 'USA',
      legalName: 'Tavrions Solutions LLC',
      streetAddress: '405 Lexington Avenue, Suite 1900',
      locality: 'New York',
      region: 'NY',
      postalCode: '10174',
      countryCode: 'US',
      addressLines: ['405 Lexington Avenue, Suite 1900', 'New York, NY 10174', 'USA'],
      phone: '+1 212 555 7294',
      contactRole: 'Primary',
    },
    {
      id: 'lk',
      country: 'Sri Lanka',
      legalName: 'Tavrions Solutions (Pvt) Ltd',
      streetAddress: '18 Park Street',
      locality: 'Colombo 02',
      region: '',
      postalCode: '',
      countryCode: 'LK',
      addressLines: ['18 Park Street', 'Colombo 02', 'Sri Lanka'],
      phone: '+94 11 234 7658',
      contactRole: 'Secondary',
    },
  ] as Office[],
  /** Optional Google Analytics 4 measurement id, for example G-XXXXXXX. Loaded only after Accept. Empty = off. */
  analyticsId: '',
  /** Social profiles. Shown in the footer, the contact sections and JSON-LD. Leave url empty to hide one. */
  socialLinks: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/tavrionss/', icon: 'linkedin' },
    { label: 'Facebook', url: 'https://www.facebook.com/Tavrions/', icon: 'facebook' },
    { label: 'X (Twitter)', url: 'https://x.com/TavrionsSoltion', icon: 'x' },
    { label: 'Pinterest', url: 'https://www.pinterest.com/TavrionsSolutions/', icon: 'pinterest' },
    { label: 'YouTube', url: 'https://www.youtube.com/@Tavrions', icon: 'youtube' },
  ] as ExternalLink[],
  /** Company listings, shown next to the social profiles. Paste the profile link into url to show one. */
  citationLinks: [
    { label: 'F6S', url: 'https://www.f6s.com/tavrions', icon: 'f6s' },
    { label: 'Crunchbase', url: 'https://www.crunchbase.com/organization/tavrions', icon: 'crunchbase' },
  ] as ExternalLink[],
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;
export const mailHref = (subject?: string) =>
  `mailto:${siteConfig.contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
