/**
 * ─────────────────────────────────────────────────────────────
 *  PRODUCT CATALOGUE
 *  • Prices are PLACEHOLDERS in INR — update them to your real menu.
 *  • `featured`   → shown in the Home page "Signature Creations" showcase.
 *  • `bestseller` → shown in the Home page "Best Sellers" grid.
 *    Set these from your real sales data.
 *  • `images` are Unsplash photo ids (see src/utils/images.js). To use your
 *    own photography, put files in /public/images and use { src: '/images/x.jpg' }.
 * ─────────────────────────────────────────────────────────────
 */

export const categories = [
  { id: 'chocolate', label: 'Chocolate' },
  { id: 'classic', label: 'Classics' },
  { id: 'fruit', label: 'Fruit & Fresh Cream' },
  { id: 'designer', label: 'Designer' },
  { id: 'cheesecake', label: 'Cheesecakes' },
  { id: 'wedding', label: 'Wedding & Tiered' },
];

const standard = (p500, p1, p2) => [
  { label: '500 g', serves: 'Serves 4–6', price: p500 },
  { label: '1 kg', serves: 'Serves 8–10', price: p1 },
  { label: '2 kg', serves: 'Serves 16–20', price: p2 },
];

export const products = [
  {
    slug: 'chocolate-truffle-cake',
    name: 'Chocolate Truffle Cake',
    category: 'chocolate',
    featured: true,
    bestseller: true,
    images: [
      { id: '1578985545062-69928b1d9587', alt: 'Chocolate truffle cake with piped chocolate rosettes and glossy ganache drip' },
      { id: '1517427294546-5aa121f68e8a', alt: 'Slice of layered dark chocolate cake on a marble table' },
      { id: '1588195538326-c5b1e9f80a1b', alt: 'Cake finished with a dark chocolate ganache drip on a stand' },
    ],
    short: 'Moist dark chocolate sponge layered with silky truffle ganache.',
    description:
      'Our most indulgent creation. Deep cocoa sponge is layered with velvety chocolate truffle, finished with a mirror-glossy ganache and hand-piped rosettes — rich, smooth and utterly decadent.',
    notes: ['Dark chocolate', 'Truffle ganache', 'Cocoa sponge'],
    sizes: standard(899, 1699, 3199),
  },
  {
    slug: 'red-velvet-cake',
    name: 'Red Velvet Cake',
    category: 'classic',
    featured: true,
    bestseller: true,
    images: [
      { id: '1616541823729-00fe0aacd32c', alt: 'Slice of red velvet cake with cream cheese frosting and strawberries' },
      { id: '1586788680434-30d324b2d46f', alt: 'Red velvet cake slice on a plate with the cake behind it' },
      { id: '1614707267537-b85aaf00c4b7', alt: 'Red velvet cupcake topped with cream cheese frosting and red crumbs' },
    ],
    short: 'Crimson velvet sponge with a light, tangy cream cheese frosting.',
    description:
      'A timeless romantic classic. Tender crimson sponge with a whisper of cocoa, layered with whipped cream cheese frosting that balances sweetness with a gentle tang.',
    notes: ['Velvet sponge', 'Cream cheese', 'Hint of cocoa'],
    sizes: standard(999, 1849, 3499),
  },
  {
    slug: 'black-forest-cake',
    name: 'Black Forest Cake',
    category: 'classic',
    bestseller: true,
    images: [
      { id: '1606890737304-57a1ca8a5b62', alt: 'Layered black forest cake with whipped cream and glossy cherries' },
      { id: '1605807646983-377bc5a76493', alt: 'Chocolate cake with cherries and chocolate shavings on a decorative plate' },
    ],
    short: 'Chocolate sponge, whipped cream and juicy cherries.',
    description:
      'The classic, done royally. Light chocolate sponge soaked in cherry syrup, layered with fresh whipped cream and cherries, then crowned with chocolate shavings.',
    notes: ['Cherries', 'Whipped cream', 'Chocolate shavings'],
    sizes: standard(749, 1399, 2649),
  },
  {
    slug: 'butterscotch-cake',
    name: 'Butterscotch Cake',
    category: 'classic',
    bestseller: true,
    images: [
      { id: '1542826438-bd32f43d626f', alt: 'Butterscotch cake with glossy caramel glaze, strawberries and chocolate decoration' },
      { id: '1586985289688-ca3cf47d3e6e', alt: 'Pastry chef piping cream rosettes in caramel and chocolate tones' },
    ],
    short: 'Golden caramel, crunchy praline and buttery vanilla sponge.',
    description:
      'Warm, golden and comforting. Vanilla sponge layered with butterscotch cream and crunchy caramel praline, finished with a silky caramel glaze.',
    notes: ['Caramel glaze', 'Praline crunch', 'Vanilla sponge'],
    sizes: standard(699, 1299, 2449),
  },
  {
    slug: 'royal-pineapple-cake',
    name: 'Royal Pineapple Cake',
    category: 'fruit',
    images: [
      { id: '1488477304112-4944851de03d', alt: 'Fresh fruit cake layered with whipped cream and a glossy golden topping' },
      { id: '1565958011703-44f9829ba187', alt: 'Slice of layered sponge cake with cream and fresh fruit' },
    ],
    short: 'Fresh pineapple, airy vanilla sponge and clouds of whipped cream.',
    description:
      'Light, fruity and refreshing. Airy vanilla sponge soaked in pineapple syrup and layered with fresh pineapple and whipped cream — a crowd-pleaser for every age.',
    notes: ['Fresh pineapple', 'Whipped cream', 'Vanilla sponge'],
    sizes: standard(649, 1199, 2249),
  },
  {
    slug: 'designer-birthday-cake',
    name: 'Designer Birthday Cake',
    category: 'designer',
    featured: true,
    images: [
      { id: '1558301211-0d8c8ddee6ec', alt: 'Pink designer birthday cake with white drip, sprinkles and cherries' },
      { id: '1621303837174-89787a7d4729', alt: 'Pink drip cake topped with an ice-cream cone and sprinkles' },
      { id: '1616690710400-a16d146927c5', alt: 'Tall cookies and cream drip cake with sprinkles' },
    ],
    short: 'A one-of-a-kind showpiece designed around your theme.',
    description:
      'Tell us your theme, colours and favourite flavour — we will design a showstopping cake that is as personal as the celebration itself. Final price depends on design complexity and size.',
    notes: ['Custom theme', 'Choice of flavour', 'Hand-finished details'],
    sizes: [
      { label: '1 kg', serves: 'Serves 8–10', price: 1799 },
      { label: '2 kg', serves: 'Serves 16–20', price: 3299 },
      { label: '3 kg', serves: 'Serves 24–30', price: 4799 },
    ],
  },
  {
    slug: 'belgian-chocolate-mousse-cake',
    name: 'Belgian Chocolate Mousse Cake',
    category: 'chocolate',
    bestseller: true,
    images: [
      { id: '1602351447937-745cb720612f', alt: 'Chocolate mousse cake with glossy drip and pearl sprinkles' },
      { id: '1606313564200-e75d5e30476c', alt: 'Moist chocolate cake slice with a chocolate drizzle' },
    ],
    short: 'Airy chocolate mousse on a fudgy sponge base.',
    description:
      'Feather-light chocolate mousse set over a fudgy sponge base and finished with a glossy chocolate glaze and crisp chocolate pearls.',
    notes: ['Chocolate mousse', 'Fudgy base', 'Chocolate pearls'],
    sizes: standard(949, 1799, 3399),
  },
  {
    slug: 'strawberry-cream-cake',
    name: 'Strawberry Cream Cake',
    category: 'fruit',
    featured: true,
    images: [
      { id: '1611293388250-580b08c4a145', alt: 'Strawberry cream cake with halved strawberries around the sides' },
      { id: '1565958011703-44f9829ba187', alt: 'Layered sponge with cream and fresh berries' },
    ],
    short: 'Vanilla sponge, light cream and fresh strawberries.',
    description:
      'Inspired by the French fraisier: vanilla sponge with silky vanilla cream, studded with fresh strawberries and topped with a delicate glaze.',
    notes: ['Fresh strawberries', 'Vanilla cream', 'Light sponge'],
    sizes: standard(899, 1699, 3199),
  },
  {
    slug: 'berry-blossom-cake',
    name: 'Berry Blossom Cake',
    category: 'fruit',
    images: [
      { id: '1559620192-032c4bc4674e', alt: 'Cream cake topped with blackberries and lilac flowers on a cake stand' },
      { id: '1505976378723-9726b54e9bb9', alt: 'Rustic cake topped with sugared raspberries and pistachios' },
    ],
    short: 'Seasonal berries, vanilla cream and edible florals.',
    description:
      'An elegant naked-style cake layered with vanilla cream and berry compote, crowned with fresh seasonal berries and delicate edible flowers.',
    notes: ['Seasonal berries', 'Berry compote', 'Edible florals'],
    sizes: standard(999, 1899, 3599),
  },
  {
    slug: 'macaron-dream-cake',
    name: 'Macaron Dream Cake',
    category: 'designer',
    images: [
      { id: '1627834377411-8da5f4f09de8', alt: 'Drip cake decorated with macarons and wafer cones' },
      { id: '1562440499-64c9a111f713', alt: 'Pastel pink striped drip cake topped with macarons' },
    ],
    short: 'A tall drip cake crowned with handmade macarons.',
    description:
      'A tall celebration cake with a glossy drip, finished with French macarons and playful details — customisable to your colour palette.',
    notes: ['French macarons', 'Ganache drip', 'Custom colours'],
    sizes: [
      { label: '1 kg', serves: 'Serves 8–10', price: 2199 },
      { label: '2 kg', serves: 'Serves 16–20', price: 3999 },
    ],
  },
  {
    slug: 'floral-pastel-cake',
    name: 'Floral Pastel Cake',
    category: 'designer',
    images: [
      { id: '1557308536-ee471ef2c390', alt: 'Soft pink cake decorated with fresh flowers, berries and meringues' },
      { id: '1562777717-dc6984f65a63', alt: 'Lavender cake with piped buttercream flowers' },
    ],
    short: 'Soft pastel buttercream with piped florals.',
    description:
      'Romantic and refined: smooth pastel buttercream finished with hand-piped flowers — perfect for anniversaries, showers and intimate celebrations.',
    notes: ['Piped florals', 'Pastel buttercream', 'Choice of sponge'],
    sizes: [
      { label: '1 kg', serves: 'Serves 8–10', price: 1999 },
      { label: '2 kg', serves: 'Serves 16–20', price: 3699 },
    ],
  },
  {
    slug: 'blueberry-cheesecake',
    name: 'Blueberry Cheesecake',
    category: 'cheesecake',
    images: [
      { id: '1533134242443-d4fd215305ad', alt: 'Slice of baked cheesecake topped with blueberry compote' },
      { id: '1622621746668-59fb299bc4d7', alt: 'Cheesecake with a glossy berry glaze and fresh strawberries' },
    ],
    short: 'Creamy baked cheesecake with blueberry compote.',
    description:
      'A rich, creamy baked cheesecake on a buttery biscuit base, finished with a generous layer of blueberry compote.',
    notes: ['Baked cheesecake', 'Biscuit base', 'Blueberry compote'],
    sizes: standard(1099, 1999, 3799),
  },
  {
    slug: 'strawberry-cheesecake',
    name: 'Strawberry Cheesecake',
    category: 'cheesecake',
    images: [
      { id: '1622621746668-59fb299bc4d7', alt: 'Strawberry cheesecake with a glossy berry glaze' },
      { id: '1611293388250-580b08c4a145', alt: 'Strawberry cream dessert with fresh strawberries' },
    ],
    short: 'Silky cheesecake under a glossy strawberry glaze.',
    description:
      'Silky vanilla cheesecake on a crisp biscuit base, crowned with fresh strawberries and a glossy strawberry glaze.',
    notes: ['Fresh strawberries', 'Vanilla cheesecake', 'Biscuit base'],
    sizes: standard(1099, 1999, 3799),
  },
  {
    slug: 'royal-wedding-tier-cake',
    name: 'Royal Wedding Tier Cake',
    category: 'wedding',
    featured: true,
    images: [
      { id: '1535254973040-607b474cb50d', alt: 'Three-tier white wedding cake decorated with pink and ivory roses' },
      { id: '1519654793190-2e8a4806f1f2', alt: 'Semi-naked tiered wedding cake decorated with fresh flowers' },
      { id: '1535141192574-5d4897c12636', alt: 'Tiered white cake decorated with fresh strawberries and blueberries' },
    ],
    short: 'Grand tiered centrepieces, designed with you.',
    description:
      'Multi-tier wedding cakes designed around your theme, florals and flavours. Every tier can be a different flavour. Pricing is confirmed after a design consultation.',
    notes: ['Multi-tier', 'Floral finish', 'Mixed flavours'],
    sizes: [
      { label: '3 kg · 2 tier', serves: 'Serves 25–30', price: 6499 },
      { label: '5 kg · 3 tier', serves: 'Serves 40–50', price: 10999 },
      { label: '8 kg · 4 tier', serves: 'Serves 70–80', price: 17999 },
    ],
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const categoryLabel = (id) => categories.find((c) => c.id === id)?.label ?? id;
