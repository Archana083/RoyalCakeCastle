import {
  LuWheat,
  LuGem,
  LuHeartHandshake,
  LuPartyPopper,
  LuShieldCheck,
  LuPalette,
  LuSparkles,
  LuChefHat,
  LuLeaf,
  LuHeart,
  LuHandHeart,
  LuAward,
  LuMessageCircle,
  LuPencilRuler,
  LuCircleCheck,
  LuGift,
} from 'react-icons/lu';

/** Main navigation (shared by Navbar, mobile menu and Footer). */
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Cakes', to: '/cakes' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Occasions', to: '/occasions' },
  { label: 'Contact', to: '/contact' },
];

export const highlights = [
  { icon: LuWheat, title: 'Freshly Baked Daily', text: 'Every cake is baked to order, so it reaches you at its very best.' },
  { icon: LuGem, title: 'Premium Ingredients', text: 'Fine chocolate, real butter, fresh cream and seasonal fruit.' },
  { icon: LuHeartHandshake, title: 'Crafted with Love', text: 'Hand-finished with patience and an eye for every detail.' },
  { icon: LuPartyPopper, title: 'Made for Every Celebration', text: 'From intimate dinners to grand weddings.' },
];

export const whyChooseUs = [
  {
    icon: LuSparkles,
    title: 'Premium Quality Ingredients',
    text: 'We source the finest chocolate, dairy and fruit, because extraordinary cakes start with extraordinary ingredients.',
  },
  {
    icon: LuShieldCheck,
    title: 'Fresh & Hygienic Preparation',
    text: 'Baked fresh in a clean, carefully maintained kitchen and packed with care for every order.',
  },
  {
    icon: LuPalette,
    title: 'Beautiful Custom Designs',
    text: 'Share your theme, colours or inspiration — we turn your ideas into a cake that is truly yours.',
  },
  {
    icon: LuChefHat,
    title: 'Perfect for Every Occasion',
    text: 'Birthdays, weddings, baby showers or office parties — a cake sized and styled for the moment.',
  },
];

/* ── About page ─────────────────────────────────────────── */

export const story = [
  'Every cake that leaves our kitchen begins as a conversation — about the person it is for, the moment it will mark, and the flavours that will make it unforgettable.',
  'We bake in small batches, finish every detail by hand and never rush the things that matter. Because to us, a cake is not just dessert; it is the centrepiece of a memory.',
  'Royal Cake Castle was created with one simple promise: that every celebration, big or small, deserves something truly special at its heart.',
];

export const philosophy = [
  {
    title: 'Flavour First',
    text: 'A beautiful cake must taste even better than it looks. Every recipe is balanced so sweetness never overwhelms flavour.',
  },
  {
    title: 'Made by Hand',
    text: 'From piping rosettes to placing each berry, our finishing is done by hand — never rushed, never mass-produced.',
  },
  {
    title: 'Designed Around You',
    text: 'Your story, your colours, your celebration. We listen first, then design a cake that feels unmistakably yours.',
  },
];

export const qualityPoints = [
  'Baked to order — never stored for days on a shelf',
  'Real butter, fresh cream and fine chocolate',
  'Seasonal fruit chosen for ripeness and flavour',
  'Clean, hygienic kitchen and careful packaging',
  'Small batches so every cake gets full attention',
];

export const values = [
  { icon: LuLeaf, title: 'Honesty', text: 'Real ingredients, clear pricing and recipes we are proud to stand behind.' },
  { icon: LuAward, title: 'Craftsmanship', text: 'Patience and precision in every layer, every finish, every detail.' },
  { icon: LuHeart, title: 'Warmth', text: 'Every customer is welcomed like family, every order treated like our own celebration.' },
  { icon: LuHandHeart, title: 'Care', text: 'From the first message to the final slice, we look after every moment.' },
];

/* ── Occasions page — custom order process ──────────────── */

export const orderSteps = [
  { icon: LuMessageCircle, title: 'Share Your Idea', text: 'Message us on WhatsApp with your occasion, date, size and any inspiration photos.' },
  { icon: LuPencilRuler, title: 'Design & Quote', text: 'We suggest flavours and design details, then share a clear quote for your cake.' },
  { icon: LuCircleCheck, title: 'Confirm Your Order', text: 'Once you are happy with the design, we confirm the details and begin baking.' },
  { icon: LuGift, title: 'Celebrate', text: 'Your freshly finished cake is ready for the moment that matters.' },
];
