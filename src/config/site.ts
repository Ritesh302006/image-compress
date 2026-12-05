export const siteConfig = {
  name: 'Convertly Tool',
  tagline: 'Free Online Tools to Convert, Compress and Simplify.',
  url: (import.meta.env.VITE_SITE_URL || 'https://convertlytool.com').replace(/\/$/, ''),
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'support@convertlytool.com',
  gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID || '',
  gscVerification: import.meta.env.VITE_GSC_VERIFICATION || '',
  adsenseClientId: import.meta.env.VITE_ADSENSE_CLIENT_ID || '',
  adsenseEnabled:
    import.meta.env.VITE_ADSENSE_ENABLED === 'true' &&
    Boolean(import.meta.env.VITE_ADSENSE_CLIENT_ID),
} as const;
