/**
 * Navigation Configuration
 *
 * @description
 * Centralized navigation configuration for header and footer.
 * All navigation items are defined here for consistency and easy maintenance.
 *
 * Items with a `feature` property will only be shown if that feature is enabled
 * in the site config's feature flags.
 */

import type { Navigation } from '../lib/types';

export const navigation: Navigation = {
  /**
   * Header Navigation
   */
  header: {
    main: [
      { label: 'HOME', href: '/' },
      { label: 'ABOUT US', href: '/about' },
      { label: 'SERVICES', href: '/services' },
      { label: 'CAREERS', href: '/careers' },
      { label: 'BLOG', href: '/blog', feature: 'blog' },
      { label: 'CONTACT US', href: '/contact' },
    ],
    cta: [
      { label: 'Book Consultation', href: '/contact', variant: 'primary' },
    ],
  },

  /**
   * Footer Navigation
   */
  footer: {
    product: [
      { label: 'Branding', href: '/services/branding' },
      { label: 'Digital Marketing', href: '/services/digital-marketing' },
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'SEO', href: '/services/seo' },
      { label: 'Content Strategy', href: '/services/content' },
    ],
    solutions: [
      { label: 'Startups', href: '/solutions/startups' },
      { label: 'Enterprise', href: '/solutions/enterprise' },
      { label: 'E-commerce', href: '/solutions/ecommerce' },
    ],
    resources: [
      { label: 'Case Studies', href: '/work' },
      { label: 'Blog', href: '/blog', feature: 'blog' },
      { label: 'Guides', href: '/guides' },
    ],
    company: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
    legal: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
};
