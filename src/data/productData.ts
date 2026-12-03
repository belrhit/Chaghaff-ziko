import { Product } from '../types';
import innerPeacePortrait from '../assets/images/inner-peace-portrait.webp';
import innerPeaceDuo from '../assets/images/inner-peace-duo.webp';
import innerPeaceLowAngle from '../assets/images/inner-peace-low-angle.webp';

export const PRE_ON_DEMAND_SIZES: Array<'M' | 'L' | 'XL'> = ['XL'];

export const isPreOnDemandSize = (size: string): boolean =>
  PRE_ON_DEMAND_SIZES.includes(size as 'M' | 'L' | 'XL');

export const CHAGHAF_PRODUCT: Product = {
  id: 'chg-hoodie-inner-peace',
  title: 'INNER PEACE',
  tagline: 'HOODIE — COLLECTION 01',
  price: 300,
  shippingCost: 35,
  shippingLabel: 'Livraison (+35 MAD)',
  currency: 'MAD',
  description:
    'CHAGHAF INNER PEACE Hoodie en broderie, tissu 330 GSM. Taille XL disponible en Pre on Demand.',
  fabricSpecs: [
    'Hoodie — Broderie',
    'Tissu: 330 GSM Heavyweight',
    'XL: Pre on Demand (montant supplémentaire à prévoir)',
  ],
  sizes: ['M', 'L', 'XL'],
  images: [
    {
      id: 'img-1',
      src: innerPeacePortrait,
      alt: 'Portrait devant un mur en pierre avec le hoodie INNER PEACE',
      label: '01',
    },
    {
      id: 'img-2',
      src: innerPeaceDuo,
      alt: 'Deux personnes portent le hoodie INNER PEACE brodé',
      label: '02',
    },
    {
      id: 'img-3',
      src: innerPeaceLowAngle,
      alt: 'Portrait en contre-plongée avec le hoodie INNER PEACE brodé',
      label: '03',
    },
  ],
  inStock: true,
  stockCount: 15,
};

export const BRAND_CONTACTS = {
  instagram: 'https://instagram.com/chaghaf.life',
  instagramHandle: '@chaghaf.life',
  email: 'chaghafforlife@gmail.com',
};
