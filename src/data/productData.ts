import { Product } from '../types';
import chaghafImg1 from '../assets/images/chaghaf.1.jpg';
import chaghafImg2 from '../assets/images/chaghaf.2.jpg';
import chaghafImg3 from '../assets/images/chaghaf.3.jpg';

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
      src: chaghafImg1,
      alt: 'CHAGHAF INNER PEACE Hoodie - Front',
      label: '01',
    },
    {
      id: 'img-2',
      src: chaghafImg2,
      alt: 'CHAGHAF INNER PEACE Hoodie - Back',
      label: '02',
    },
    {
      id: 'img-3',
      src: chaghafImg3,
      alt: 'CHAGHAF INNER PEACE Hoodie - Detail',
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