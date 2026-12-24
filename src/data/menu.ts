import signatureLatteImg from '../assets/menu-signature-latte.jpg';
import darkMochaImg from '../assets/menu-dark-mocha.jpg';
import caramelMacchiatoImg from '../assets/menu-caramel-macchiato.jpg';
import cappuccinoImg from '../assets/menu-cappuccino.jpg';
import coldBrewImg from '../assets/menu-cold-brew.jpg';
import spanishLatteImg from '../assets/menu-spanish-latte.jpg';
import type { MenuCategory, MenuItem } from '../types';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Signature & Sweet',
  'Espresso Classics',
  'Iced Craft',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dooms-signature-latte',
    name: "Doom's Signature Latte",
    shortDescription:
      'Double-shot house roast folded into velvety microfoam with smoked demerara and toasted caramel crema.',
    story:
      "The cup that gave Doom's Cafe its name. We extract our dark-medium Chikmagalur-inspired blend short and syrupy, lace it with house-smoked jaggery caramel, and crown it with micro-textured milk poured to a glossy rosetta.",
    priceInr: 280,
    category: 'Signature & Sweet',
    temperature: 'Hot',
    roastLevel: 4,
    tastingNotes: ['Toasted Hazelnut', 'Smoked Caramel', 'Velvet Cocoa'],
    origin: 'House Dark-Medium Blend',
    sizeMl: 260,
    badge: 'House Icon',
    image: signatureLatteImg,
    imageAlt: "Doom's Signature Latte with rosetta latte art in a matte charcoal ceramic cup",
  },
  {
    id: 'dark-mocha',
    name: 'Dark Mocha',
    shortDescription:
      'Rich espresso melted into 70% single-origin dark cacao ganache, finished with steamed milk and grated cocoa.',
    story:
      'Never cloying, deeply nocturnal. Our Dark Mocha marries intense double espresso with slow-whisked 70% dark chocolate ganache, lifted with a whisper of flaky sea salt and crowned with bitter cocoa dust.',
    priceInr: 310,
    category: 'Signature & Sweet',
    temperature: 'Hot',
    roastLevel: 5,
    tastingNotes: ['70% Dark Cacao', 'Espresso Bitters', 'Sea Salt'],
    origin: 'Idukki Cacao & Estate Arabica',
    sizeMl: 270,
    badge: 'Rich & Bold',
    image: darkMochaImg,
    imageAlt: 'Dark Mocha served in a brown stoneware mug dusted with cocoa powder and a dark chocolate curl',
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    shortDescription:
      'Silky vanilla-kissed milk stained with freshly pulled espresso and finished with slow-cooked amber caramel.',
    story:
      'Layered for visual serenity and palate contrast. Warm velvety milk infused with subtle vanilla bean meets a bright dark espresso mark, drizzled with house-simmered salted amber caramel.',
    priceInr: 295,
    category: 'Signature & Sweet',
    temperature: 'Hot / Iced',
    roastLevel: 3,
    tastingNotes: ['Amber Caramel', 'Madagascar Vanilla', 'Creamy Finish'],
    origin: 'Single-Estate Arabica',
    sizeMl: 280,
    image: caramelMacchiatoImg,
    imageAlt: 'Caramel Macchiato layered inside a double-walled minimalist glass on a wooden cafe table',
  },
  {
    id: 'classic-cappuccino',
    name: 'Classic Cappuccino',
    shortDescription:
      'Equal harmony of bold ristretto espresso, warm milk, and airy pillowy microfoam with natural chestnut sweetness.',
    story:
      'A disciplined tribute to timeless coffee bars. Pulled tight to preserve crema integrity and balanced with dense, naturally sweet microfoam—served strictly warm in thick-walled stoneware.',
    priceInr: 240,
    category: 'Espresso Classics',
    temperature: 'Hot',
    roastLevel: 4,
    tastingNotes: ['Roasted Almond', 'Brown Butter', 'Crisp Crema'],
    origin: 'Washed High-Altitude Arabica',
    sizeMl: 190,
    image: cappuccinoImg,
    imageAlt: 'Overhead view of a Classic Cappuccino with dense chestnut crema on a dark walnut surface',
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    shortDescription:
      'Coarsely ground beans slow-steeped for 18 hours in chilled filtered water—smooth, dark, and effortlessly low-acid.',
    story:
      'Patience bottled in amber glass. Our overnight immersion extraction draws out deep molasses and cacao notes while leaving harsh bitterness behind, poured over crystal ice for a silky lingering finish.',
    priceInr: 260,
    category: 'Iced Craft',
    temperature: 'Iced',
    roastLevel: 4,
    tastingNotes: ['Dark Cherry', 'Molasses', 'Silky Malt'],
    origin: 'Natural Process Single Origin',
    sizeMl: 300,
    badge: '18-Hr Steep',
    image: coldBrewImg,
    imageAlt: 'Slow-steeped Cold Brew swirling with velvety cream over clear ice against warm cafe bokeh',
  },
  {
    id: 'spanish-latte',
    name: 'Spanish Latte',
    shortDescription:
      'Hypnotic cascade of double espresso swirled over chilled milk and delicate caramelized condensed cream.',
    story:
      'Indulgent without losing the roast’s spine. Two brisk shots of espresso descend slowly through a ribbon of sweetened condensed milk and cold whole milk—crafted to stir gently as dusk settles in.',
    priceInr: 320,
    category: 'Iced Craft',
    temperature: 'Hot / Iced',
    roastLevel: 3,
    tastingNotes: ['Sweet Cream', 'Caramelized Milk', 'Bold Espresso'],
    origin: 'Signature Espresso Blend',
    sizeMl: 310,
    badge: 'Guest Favourite',
    image: spanishLatteImg,
    imageAlt: 'Iced Spanish Latte with marbled dark espresso swirling into cream in a tall glass',
  },
];
