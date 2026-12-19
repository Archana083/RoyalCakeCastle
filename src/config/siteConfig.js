/**
 * ─────────────────────────────────────────────────────────────
 *  ROYAL CAKE CASTLE — CENTRAL SITE CONFIGURATION
 *  Update every business detail here. All components read from
 *  this file, so you never have to hunt through the code.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: 'Royal Cake Castle',
  shortName: 'Royal Cake',
  /** Your live domain, used for SEO canonical links. PLACEHOLDER */
  url: 'https://www.royalcakecastle.com',
  announcement: 'Crafting Sweet Memories, One Cake at a Time ✨',
  description:
    'Handcrafted luxury cakes made with love, passion and the finest ingredients — for every birthday, wedding and celebration in between.',

  /**
   * WhatsApp number in international format, digits only — no "+", spaces or dashes.
   * Example for an Indian number +91 98XXX XXXXX → '9198XXXXXXXX'.
   * PLACEHOLDER: replace before going live.
   */
  whatsappNumber: '910000000000',

  contact: {
    phoneDisplay: '+91 00000 00000', // PLACEHOLDER
    phoneHref: '+910000000000', // PLACEHOLDER — used for tel: links
    whatsappDisplay: '+91 00000 00000', // PLACEHOLDER
    email: 'hello@royalcakecastle.com', // PLACEHOLDER
    address: {
      line1: 'Shop No. __, Building / Street name', // PLACEHOLDER — copy the exact address from Google Maps
      line2: 'Virar West, Vasai-Virar, Maharashtra', // CONFIRM — area taken from the Google Maps pin
    },
    hours: [
      { days: 'Monday – Saturday', time: '10:00 AM – 9:00 PM' }, // PLACEHOLDER — copy from Google listing
      { days: 'Sunday', time: '11:00 AM – 8:00 PM' }, // PLACEHOLDER
    ],
  },

  /**
   * The real Google Maps listing for Royal Cake Castle.
   * Coordinates and place id were taken from the shared Google Maps link.
   */
  google: {
    lat: 19.4576081,
    lng: 72.8041035,
    /** Opens the business listing (photos, reviews, hours) on Google Maps. */
    mapsUrl: 'https://www.google.com/maps?cid=15697014052114543986',
    /** Embedded map centred on the shop pin. */
    embedUrl: 'https://maps.google.com/maps?q=Royal%20Cake%20Castle%4019.4576081,72.8041035&z=17&output=embed',
    /** Directions from the visitor's location to the shop. */
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=19.4576081,72.8041035',
    /**
     * Optional: your Google rating summary, shown above the reviews.
     * Copy the numbers from your Google Business Profile, e.g. rating: 4.8, reviewCount: 120.
     * Leave as null to hide.
     */
    rating: null,
    reviewCount: null,
  },


  social: [
    { name: 'Instagram', href: 'https://www.instagram.com/' }, // PLACEHOLDER
    { name: 'Facebook', href: 'https://www.facebook.com/' }, // PLACEHOLDER
    { name: 'YouTube', href: 'https://www.youtube.com/' }, // PLACEHOLDER
    { name: 'Pinterest', href: 'https://www.pinterest.com/' }, // PLACEHOLDER
  ],

  /** Prefilled WhatsApp messages used across the site. */
  whatsappMessages: {
    general: 'Hello Royal Cake Castle! I am interested in ordering a cake. Please share your available options.',
    /** Built from the product page: name, chosen size, quantity and optional cake message. */
    product: ({ name, size, quantity = 1, note, total }) =>
      [
        `Hello Royal Cake Castle! I would like to order:`,
        ``,
        `• Cake: ${name}`,
        size ? `• Size: ${size}` : null,
        `• Quantity: ${quantity}`,
        total ? `• Estimated total: ${total}` : null,
        note ? `• Message on cake: "${note}"` : null,
        ``,
        `Please confirm availability and the final price.`,
      ]
        .filter((line) => line !== null)
        .join('\n'),
    occasion: (occasion) =>
      `Hello Royal Cake Castle! I am planning a ${occasion} and would love a cake for it. Please share your available options.`,
  },

  contactForm: {
    /**
     * Optional: a form backend URL that accepts JSON POST requests
     * (e.g. Formspree "https://formspree.io/f/xxxxxx", Getform, or your own API).
     * Leave empty and the form will open WhatsApp with the customer's message prefilled.
     */
    endpoint: '',
  },

  currency: { code: 'INR', locale: 'en-IN' },
};

export const isPlaceholderWhatsApp = /^910+$/.test(siteConfig.whatsappNumber);
