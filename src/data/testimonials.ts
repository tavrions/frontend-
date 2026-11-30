// Real customer testimonials. Starts empty on purpose.
// Add an entry ONLY with the customer's written permission, and set both
// consent and verified to true after you have that permission on file.
// Entries where consent or verified is false are never shown. If no entry
// qualifies, the testimonials section is not rendered at all.

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** The customer gave written permission to publish this quote. */
  consent: boolean;
  /** Someone at Tavrions checked the wording and the permission record. */
  verified: boolean;
}

export const testimonials: Testimonial[] = [];
