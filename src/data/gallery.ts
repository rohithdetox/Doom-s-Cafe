import galleryBaristaImg from '../assets/gallery-barista.jpg';
import galleryDessertImg from '../assets/gallery-dessert.jpg';
import galleryBeansImg from '../assets/gallery-beans-roast.jpg';
import galleryEspressoImg from '../assets/gallery-espresso.jpg';
import galleryCremaImg from '../assets/gallery-crema.jpg';
import aboutBeansImg from '../assets/about-beans.jpg';
import expInteriorImg from '../assets/exp-interior.jpg';
import type { GalleryItem } from '../types';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Precision Tamping',
    category: 'Barista Craft',
    caption: 'Every shot begins with calibrated pressure, freshly ground dark roast, and steady hands.',
    image: galleryBaristaImg,
    imageAlt: 'Barista tamping fresh espresso grounds into a brass portafilter',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-5 md:row-span-2',
  },
  {
    id: 'gal-2',
    title: 'Pain au Chocolat & Espresso',
    category: 'Bakery & Pairing',
    caption: 'Warm laminated pastry served on raw travertine beside a velvet double espresso.',
    image: galleryDessertImg,
    imageAlt: 'Flaky dark chocolate croissant on raw travertine plate beside a dark espresso cup',
    aspectClass: 'aspect-[4/5]',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'gal-3',
    title: 'Velvet Crema',
    category: 'Espresso Close-up',
    caption: 'Tiger-striped golden crema settling into dark stoneware right off the group head.',
    image: galleryEspressoImg,
    imageAlt: 'Overhead shot of a freshly extracted espresso shot on dark stone',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-3',
  },
  {
    id: 'gal-4',
    title: 'After-Hours Glow',
    category: 'Atmosphere',
    caption: 'Amber pendants, chalkboard notes, and quiet corners made for slow evenings.',
    image: expInteriorImg,
    imageAlt: 'Moody cafe interior with warm glowing pendant lamps and chalkboard menu',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-7',
  },
  {
    id: 'gal-5',
    title: 'Single-Origin Roasts',
    category: 'Bean Selection',
    caption: 'Small-batch dark roasted beans gleaming with aromatic natural oils before resting.',
    image: galleryBeansImg,
    imageAlt: 'Macro photograph of glossy dark roasted specialty coffee beans',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'gal-6',
    title: 'Morning Pour',
    category: 'Coffee Close-up',
    caption: 'Unfiltered black brew showcasing deep roasted aromatics and delicate crema bubbles.',
    image: galleryCremaImg,
    imageAlt: 'Overhead dark black coffee with golden foam ring on aged wood',
    aspectClass: 'aspect-[4/5]',
    spanClass: 'md:col-span-3',
  },
  {
    id: 'gal-7',
    title: 'Measured in Brass',
    category: 'Preparation',
    caption: 'Whole beans weighed to the tenth of a gram in brushed brass before grinding.',
    image: aboutBeansImg,
    imageAlt: 'Antique brass scoop holding dark roasted coffee beans on charred oak',
    aspectClass: 'aspect-[4/5]',
    spanClass: 'md:col-span-4',
  },
];
