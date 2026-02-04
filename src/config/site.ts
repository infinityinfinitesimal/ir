/**
 * Site Configuration
 *
 * @description
 * Core site metadata and branding settings.
 * These values can be customized via environment variables or by editing the defaults below.
 */

import type { SocialLinks, LegalConfig } from '../lib/types';

/** Site name displayed in header, footer, and meta tags */
export const name = import.meta.env.SITE_NAME || 'Infinity Reach';

/** Site description for SEO and meta tags */
export const description =
  import.meta.env.SITE_DESCRIPTION || 'Infinity Reach is a storytelling company with branding & digital marketing expertise, built around human behavior to create meaningful brand connections.';

/** Production URL of your site (used for sitemap, RSS, canonical URLs) */
export const url = import.meta.env.SITE_URL || 'https://infinityreach.com';

/** Author name for meta tags and copyright */
export const author = import.meta.env.SITE_AUTHOR || 'Infinity Reach';

/** Path to logo file (relative to /public) */
export const logo = '/infinity-reach-logo.png';

/** Path to Open Graph image (relative to /public) */
export const ogImage = '/images/og-image.png';

/** Social media links */
export const social: SocialLinks = {
  twitter: 'https://twitter.com/infinityreach',
  github: 'https://github.com/infinityreach',
  discord: 'https://instagram.com/infinityreach', // Using discord field for Insta temporarily or adding new field if type allows, sticking to existing for now or leaving blank if inappropriate. Let's map to existing or generic.
};

/** Legal configuration for privacy policy and terms pages */
export const legal: LegalConfig = {
  privacyEmail: 'privacy@infinityreach.com',
  legalEmail: 'legal@infinityreach.com',
  lastUpdated: 'January 22, 2026',
};
