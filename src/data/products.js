export const COLORS = [
  { name: 'Obsidian', hex: '#1C1C1E' },
  { name: 'Desert Sand', hex: '#D0B9A7' },
  { name: 'Matcha Olive', hex: '#89937B' },
  { name: 'Royal Blue', hex: '#2563EB' },
  { name: 'Luxe Gold', hex: '#D6B46A' },
  { name: 'Crimson', hex: '#9F2F3A' },
]

export const colorByName = (name) => COLORS.find((c) => c.name === name) || COLORS[0]

/*
  Every product is drawn by <ProductArt kind variant color />, so the colour the
  customer picks is painted on the item itself (shirt, trouser, shoe, bat...) —
  never on the background.
    kind    : jersey | tee | whites | hoodie | trouser | track | shorts | spike | shoe | bat | ball | gloves
    variant : small style switch inside a kind (different bats, shoes, trousers)
    color   : the showcase colour the item is shown in by default
*/
export const PRODUCTS = [
  {
    id: 'p1', name: 'Elite Cricket Jersey', short: 'Elite Jersey', category: 'Shirts', price: 3499, tag: 'BEST SELLER',
    kind: 'jersey', variant: 0, color: 'Royal Blue',
    description: 'A match-day jersey engineered with breathable knit panels, reinforced seams and a fit that moves with every swing.',
    features: ['Moisture-wicking knit', 'Reinforced stitching', 'Athletic tapered fit'],
  },
  {
    id: 'p2', name: 'Pro Training Tee', short: 'Training Tee', category: 'Shirts', price: 2199, tag: 'NEW DROP',
    kind: 'tee', variant: 0, color: 'Crimson',
    description: 'Featherlight training tee with four-way stretch and anti-odour finish for longer, sharper sessions.',
    features: ['Four-way stretch', 'Anti-odour finish', 'Flatlock seams'],
  },
  {
    id: 'p3', name: 'Performance Trouser', short: 'Performance', category: 'Trousers', price: 4299, tag: 'PREMIUM',
    kind: 'trouser', variant: 0, color: 'Obsidian',
    description: 'Tailored sports trouser with articulated knees, zip pockets and a clean silhouette from warm-up to final whistle.',
    features: ['Articulated knees', 'Secure zip pockets', 'Stretch weave'],
  },
  {
    id: 'p4', name: 'Flex Fit Track Pant', short: 'Track Pant', category: 'Trousers', price: 3899, tag: 'TRENDING',
    kind: 'track', variant: 0, color: 'Matcha Olive',
    description: 'Slim tapered track pant with elasticated waist and ankle zips built for recovery days and travel.',
    features: ['Ankle zips', 'Elastic waist', 'Brushed inner feel'],
  },
  {
    id: 'p5', name: 'Velocity Runner', short: 'Velocity', category: 'Shoes', price: 7499, tag: 'TOP RATED',
    kind: 'spike', variant: 0, color: 'Crimson',
    description: 'A responsive road runner with a cloud-foam midsole and a precision-engineered upper for explosive stride transitions.',
    features: ['Cloud-foam midsole', 'Breathable upper', 'Grip outsole'],
  },
  {
    id: 'p6', name: 'Court Supreme Low', short: 'Court Low', category: 'Shoes', price: 6999, tag: 'LIMITED',
    kind: 'shoe', variant: 0, color: 'Desert Sand',
    description: 'Low-profile court shoe with a stable base and premium finish — built for quick cuts and all-day comfort.',
    features: ['Stable court base', 'Padded collar', 'Premium finish'],
  },
  {
    id: 'p7', name: 'Power Drive Bat', short: 'Power Drive', category: 'Bat', price: 8999, tag: 'PRO GEAR',
    kind: 'bat', variant: 0, color: 'Crimson',
    description: 'Hand-selected grade cane bat with a balanced pick-up, thick edges and a protective face for league cricket.',
    features: ['Grade A cane', 'Balanced pick-up', 'Protective face'],
  },
  {
    id: 'p8', name: 'Match League Ball', short: 'League Ball', category: 'Ball', price: 1299, tag: 'MATCH READY',
    kind: 'ball', variant: 0, color: 'Crimson',
    description: 'Tournament-grade ball with consistent bounce, superior seam and durable construction for long innings.',
    features: ['Consistent bounce', 'Raised seam', 'All-weather build'],
  },
  {
    id: 'p9', name: 'Training Shorts', short: 'Shorts', category: 'Trousers', price: 1899, tag: 'ESSENTIAL',
    kind: 'shorts', variant: 0, color: 'Royal Blue',
    description: 'Lightweight training shorts with a hidden liner and quick-dry fabric for high-intensity sessions.',
    features: ['Hidden liner', 'Quick-dry fabric', 'Zip pocket'],
  },
  {
    id: 'p10', name: 'Attack Hoodie', short: 'Attack Hoodie', category: 'Shirts', price: 4599, tag: 'NEW',
    kind: 'hoodie', variant: 0, color: 'Obsidian',
    description: 'Heavyweight brushed-fleece hoodie with a structured hood and ribbed cuffs for cold-weather training.',
    features: ['Brushed fleece', 'Structured hood', 'Ribbed cuffs'],
  },
  {
    id: 'p11', name: 'Grip Pro Gloves', short: 'Grip Gloves', category: 'Accessories', price: 2499, tag: 'PRO CHOICE',
    kind: 'gloves', variant: 0, color: 'Luxe Gold',
    description: 'High-grip gloves with breathable backs and adjustable straps for complete control in every condition.',
    features: ['High-grip palm', 'Breathable back', 'Adjustable strap'],
  },
  {
    id: 'p12', name: 'Street Court Classic', short: 'Street Classic', category: 'Shoes', price: 5799, tag: 'CLASSIC',
    kind: 'shoe', variant: 1, color: 'Matcha Olive',
    description: 'An everyday court classic that pairs a durable upper with cushioned comfort — on and off the field.',
    features: ['Durable upper', 'Cushioned footbed', 'Everyday fit'],
  },
  {
    id: 'p13', name: 'Test Whites Shirt', short: 'Test Whites', category: 'Shirts', price: 3999, tag: 'CLUB WHITES',
    kind: 'whites', variant: 0, color: 'Desert Sand',
    description: 'Long-sleeve collared shirt cut for long days in the field, with a soft collar and a sun-smart breathable weave.',
    features: ['Long-sleeve cut', 'Sun-smart fabric', 'Soft collar'],
  },
  {
    id: 'p14', name: 'Club Whites Trouser', short: 'Club Whites', category: 'Trousers', price: 4499, tag: 'MATCH WHITES',
    kind: 'trouser', variant: 1, color: 'Luxe Gold',
    description: 'Pleated match trouser with clean side piping and a quick-dry weave that holds its crease through a full innings.',
    features: ['Side piping', 'Pleated waist', 'Quick-dry weave'],
  },
  {
    id: 'p15', name: 'Bowler Spike Pro', short: 'Bowler Spike', category: 'Shoes', price: 8499, tag: 'BOWLER PICK',
    kind: 'spike', variant: 1, color: 'Royal Blue',
    description: 'Spiked bowling shoe with a reinforced toe drag zone and a stable heel cup for sharp run-ups and a strong landing.',
    features: ['Moulded spikes', 'Reinforced toe', 'Stable heel cup'],
  },
  {
    id: 'p16', name: 'English Willow Elite', short: 'English Willow', category: 'Bat', price: 14999, tag: 'TOURNAMENT',
    kind: 'bat', variant: 1, color: 'Royal Blue',
    description: 'Tournament-level willow blade with thick edges and a full-length profile for power through the off side.',
    features: ['Premium willow', 'Thick edges', 'Low sweet spot'],
  },
  {
    id: 'p17', name: 'Kashmir Classic Bat', short: 'Kashmir', category: 'Bat', price: 6499, tag: 'CLUB CLASSIC',
    kind: 'bat', variant: 2, color: 'Luxe Gold',
    description: 'Dependable club bat with a slim, balanced blade and a full cane handle — ready for the nets from day one.',
    features: ['Kashmir willow', 'Full cane handle', 'Pre-knocked face'],
  },
  {
    id: 'p18', name: 'Junior Strike Bat', short: 'Junior', category: 'Bat', price: 3999, tag: 'YOUNG GUNS',
    kind: 'bat', variant: 3, color: 'Matcha Olive',
    description: 'Lightweight junior bat with an easy pick-up and a scuff sheet that keeps the blade clean through the season.',
    features: ['Light pick-up', 'Cane handle', 'Scuff sheet'],
  },
]

const byId = (id) => PRODUCTS.find((p) => p.id === id)

export const FEATURED_CATS = ['Shirts', 'Trousers', 'Shoes', 'Bat']

// Four items per category — the small cards under the stage always match the selected category.
export const FEATURED_BY_CAT = {
  Shirts: ['p1', 'p2', 'p13', 'p10'].map(byId),
  Trousers: ['p3', 'p4', 'p14', 'p9'].map(byId),
  Shoes: ['p5', 'p6', 'p15', 'p12'].map(byId),
  Bat: ['p7', 'p16', 'p17', 'p18'].map(byId),
}

export const SPOTLIGHT = ['p5', 'p3', 'p7', 'p8', 'p1'].map(byId)

export const FILTERS = ['All', 'Shirts', 'Trousers', 'Shoes', 'Bat', 'Ball', 'Accessories']

export const SHOP = {
  name: 'MN Sports Wear',
  phoneDisplay: '03159833357',
  whatsapp: '+923159833357',
  email: 'muhammadnaeemsoomro123@gmail.com',
  location: 'Islamabad, Pakistan',
  maps: 'https://www.google.com/maps/search/?api=1&query=Islamabad%2C+Pakistan',
  waLink: (message) =>
    `https://wa.me/923159833357?text=${encodeURIComponent(message)}`,
}
