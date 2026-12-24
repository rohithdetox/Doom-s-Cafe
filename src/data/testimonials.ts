import type { TestimonialItem } from '../types';

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    name: 'Aarav Mehta',
    role: 'Architect & Design Collector (Fictional)',
    rating: 5,
    quote:
      "The first time I walked into Doom's Cafe, the lighting stopped me mid-sentence. Warm shadows, quiet vinyl, and a Signature Latte with a smoked caramel depth I haven't tasted anywhere else.",
    favoriteDrink: "Doom's Signature Latte",
    visitContext: 'Sample Review · Evening Visit',
  },
  {
    id: 'rev-2',
    name: 'Meera Krishnan',
    role: 'Book Editor (Fictional)',
    rating: 5,
    quote:
      'Most cafes rush you out the door. Doom’s invites you to linger over chapters and unhurried conversations. Their 18-hour Cold Brew is velvet in a glass—dark, smooth, and deeply restorative.',
    favoriteDrink: 'Cold Brew',
    visitContext: 'Sample Review · Weekend Ritual',
  },
  {
    id: 'rev-3',
    name: 'Rohan Kulkarni',
    role: 'Independent Filmmaker (Fictional)',
    rating: 5,
    quote:
      'Everything here feels deliberate—the weight of the stoneware, the hush of the pour-over bar, the bitterness of the 70% Dark Mocha. It feels less like a coffee shop and more like a sanctuary.',
    favoriteDrink: 'Dark Mocha',
    visitContext: 'Sample Review · Late Afternoon',
  },
];
