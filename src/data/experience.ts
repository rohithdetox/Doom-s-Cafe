import type { ExperienceStep, FeatureItem } from '../types';

export const FEATURES: FeatureItem[] = [
  {
    id: 'feat-beans',
    number: '01',
    title: 'Carefully Selected Beans',
    subtitle: 'Origin-First Sourcing',
    description:
      'We partner directly with fictional high-altitude estate growers to source dense arabica cherries, harvested ripe and small-batch roasted to unlock caramel and dark cacao depth.',
    detail: '100% Traceable Roast Batches',
    iconName: 'bean',
  },
  {
    id: 'feat-passion',
    number: '02',
    title: 'Crafted With Passion',
    subtitle: 'Precision Brewing Ritual',
    description:
      'Every cup is dialed in daily for humidity, grind dispersion, and extraction time. Our baristas treat espresso pulling and slow pour-overs as a calm, tactile craft.',
    detail: 'Dialed-In Every Morning',
    iconName: 'flame',
  },
  {
    id: 'feat-space',
    number: '03',
    title: 'A Space To Unwind',
    subtitle: 'Architectural Warmth',
    description:
      'Layered lighting, dark walnut acoustics, warm travertine tables, and gentle ambient soundscapes transform a quick coffee stop into an unhurried sanctuary.',
    detail: 'Quiet Corners & Late Hours',
    iconName: 'armchair',
  },
];

export const EXPERIENCE_STEPS: ExperienceStep[] = [
  {
    step: 'I',
    title: 'Weighed & Ground Fresh',
    description: 'Whole beans rested for optimal degassing, ground seconds before water meets coffee.',
    metric: '18.5g dose',
  },
  {
    step: 'II',
    title: 'Temperature Tuned',
    description: 'Filtered water held strictly between 92°C and 94°C to balance sweetness and structure.',
    metric: '93°C brew',
  },
  {
    step: 'III',
    title: 'Slowly Extracted',
    description: 'Patient bloom and spiral pour—or 9-bar velvety espresso—until every aromatic note opens.',
    metric: '02:45 min',
  },
];

export const BRAND_STATS = [
  { value: 18, suffix: ' hrs', label: 'Slow Cold Brew Steep' },
  { value: 14, suffix: '+', label: 'Seasonal Roast Notes' },
  { value: 93, suffix: '°C', label: 'Precision Extraction' },
];
