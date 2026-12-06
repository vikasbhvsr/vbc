import type { ImageMetadata } from 'astro';
import brideBrushes from '../assets/photos/bride-brushes.jpg';
import brideSeated from '../assets/photos/bride-seated.jpg';
import bridalBun from '../assets/photos/bridal-bun.jpg';
import brideNath from '../assets/photos/bride-nath.jpg';
import receptionHair from '../assets/photos/reception-hair.jpg';
import brideProfile from '../assets/photos/bride-profile.jpg';
import brideDupatta from '../assets/photos/bride-dupatta.jpg';
import type { IconName } from './icons';

export const site = {
  name: 'Vaidehi Beauty Care',
  legalName: 'Vaidehi Beauty Care & Bridal Studio',
  title: 'Vaidehi Beauty Care | Bridal makeup and salon in Ahmedabad',
  description:
    'Bridal makeup and hair by Deepa Bhavsar, plus hair, skin and spa care for every age. Two studios in Naranpura and New Ranip, Ahmedabad, since 1991.',
  phone: '+919825411321',
  phoneDisplay: '+91 98254 11321',
  whatsapp: 'https://wa.me/919825411321',
  email: 'vaidehibeautycare@gmail.com',
  founded: '1991',
  years: new Date().getFullYear() - 1991,
  hours: 'Open every day, 9 AM to 7 PM',
  gtmId: 'GTM-MK2P3L2',
  rating: { value: '4.8', total: 676 },
  social: {
    instagram: 'https://www.instagram.com/deepa_bhavsar_25/',
    facebook: 'https://www.facebook.com/vaidehibeautycarenspa/',
    youtube: 'https://www.youtube.com/channel/UCtJeLijxZEQ1x1-Cbdk00Lg',
  },
};

export const waLink = (text?: string) =>
  text ? `${site.whatsapp}?text=${encodeURIComponent(text)}` : site.whatsapp;

export interface Studio {
  id: 'naranpura' | 'ranip';
  name: string;
  address: string;
  street: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  phone: string;
  phoneDisplay: string;
  reviews: number;
  mapsUrl: string;
  mapEmbed: string;
  laser?: boolean;
}

export const studios: Studio[] = [
  {
    id: 'naranpura',
    name: 'Naranpura',
    address: 'S8/S9 Viharika Complex, Ankur Road, near Jivansmruti Society, Naranpura, Ahmedabad 380013',
    street: 'S8/S9 Viharika Complex, Ankur Road, near Jivansmruti Society, Naranpura',
    postalCode: '380013',
    latitude: 23.0585,
    longitude: 72.5552,
    phone: '+919726011321',
    phoneDisplay: '+91 97260 11321',
    reviews: 550,
    laser: true,
    mapsUrl: 'https://share.google/1Bp8RWw9PM38GwP2C',
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.0538987230966!2d72.55265027590151!3d23.058485479148594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e849d2fc020a5%3A0x9be8fc8e20faf638!2sVaidehi%20Beauty%20Care!5e0!3m2!1sen!2sin',
  },
  {
    id: 'ranip',
    name: 'New Ranip',
    address: 'FF17 Arya Villa, A/4 Anand Party Plot Road, New Ranip, Ahmedabad 382470',
    street: 'FF17 Arya Villa, A/4 Anand Party Plot Road, New Ranip',
    postalCode: '382470',
    latitude: 23.0885,
    longitude: 72.5596,
    phone: '+919081011321',
    phoneDisplay: '+91 90810 11321',
    reviews: 126,
    mapsUrl: 'https://share.google/F9aYPJxpsRwl44bwd',
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.2337452506044!2d72.55700277590216!3d23.08853767912753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e830c481d3603%3A0xea17de0365700683!2sVaidehi%20Beauty%20Care%20-%20Bridal%20Studio%20%26%20Academy%20-%20New%20Ranip!5e0!3m2!1sen!2sin',
  },
];

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/bridal/', label: 'Bridal' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export const bridalWa = (text = 'Hi Deepa! My wedding is coming up. Could we plan my bridal look?') => waLink(text);

export interface Photo {
  src: ImageMetadata;
  alt: string;
  objectPosition?: string;
}

export const heroSlides: (Photo & { caption: string })[] = [
  { src: brideBrushes, alt: 'Bride with traditional jewellery and makeup', objectPosition: '50% 30%', caption: 'Bridal makeup by Deepa Bhavsar' },
  { src: brideSeated, alt: 'Bride seated in a red and green saree', objectPosition: '60% 40%', caption: 'Wedding-day look and draping' },
  { src: bridalBun, alt: 'Bridal bun with fresh flowers', objectPosition: '45% 45%', caption: 'Bridal hair with fresh flowers' },
  { src: brideNath, alt: 'Bride with nath in soft gold light', objectPosition: '55% 40%', caption: 'Soft glam, traditional nath' },
  { src: brideDupatta, alt: 'Smiling bride in red dupatta', objectPosition: '42% 50%', caption: 'The moment before the mandap' },
];

/** Gallery grid: `span` is out of 12 columns, `ratio` is the CSS aspect-ratio. */
export const gallery: (Photo & { caption: string; span: number; ratio: string })[] = [
  { src: brideSeated, alt: 'Bride seated in red and green bridal saree', caption: 'Wedding-day look, makeup and draping', span: 7, ratio: '3/2' },
  { src: bridalBun, alt: 'Bridal bun with fresh flowers and maang tikka', objectPosition: '40% 50%', caption: 'Bridal bun with fresh flowers', span: 5, ratio: '4/5' },
  { src: brideNath, alt: 'Bride with nath and soft gold light', objectPosition: '55% 40%', caption: 'Soft glam with a traditional nath', span: 4, ratio: '4/5' },
  { src: receptionHair, alt: 'Sculpted bridal hairstyle seen from behind', objectPosition: '30% 40%', caption: 'Sculpted reception hairstyle', span: 4, ratio: '4/5' },
  { src: brideProfile, alt: 'Bride in profile with gold jewellery', objectPosition: '72% 40%', caption: 'Classic red bridal look', span: 4, ratio: '4/5' },
];

export const bridalGallery: Photo[] = [
  { src: brideBrushes, alt: 'Bridal makeup with traditional jewellery', objectPosition: '50% 30%' },
  { src: brideSeated, alt: 'Wedding-day look and draping', objectPosition: '60% 40%' },
  { src: brideDupatta, alt: 'The moment before the mandap', objectPosition: '42% 50%' },
  { src: bridalBun, alt: 'Bridal bun with fresh flowers', objectPosition: '40% 50%' },
  { src: brideNath, alt: 'Soft glam with a traditional nath', objectPosition: '55% 40%' },
  { src: receptionHair, alt: 'Sculpted reception hairstyle', objectPosition: '30% 40%' },
  { src: brideProfile, alt: 'Classic red bridal look', objectPosition: '72% 40%' },
];

export const bridalHero: Photo = { src: brideSeated, alt: 'Bride seated in a red and green bridal saree', objectPosition: '60% 35%' };
export const academyPhoto: Photo = { src: brideBrushes, alt: 'Bridal makeup with traditional jewellery', objectPosition: '50% 30%' };

export const aboutPhoto: Photo = { src: brideDupatta, alt: 'Smiling bride in red dupatta', objectPosition: '42% 50%' };
export const ogPhoto = brideBrushes;

export interface SocialImage {
  src: ImageMetadata;
  alt: string;
}

export const socialImages = {
  home: { src: brideBrushes, alt: 'Bride with traditional jewellery and makeup by Vaidehi Beauty Care' },
  services: { src: receptionHair, alt: 'Sculpted reception hairstyle by Vaidehi Beauty Care' },
  bridal: { src: brideSeated, alt: 'Bride seated in a red and green saree, bridal look by Deepa Bhavsar' },
  about: { src: brideDupatta, alt: 'Smiling bride in a red dupatta, bridal work by Deepa Bhavsar' },
  contact: { src: bridalBun, alt: 'Bridal bun with fresh flowers at Vaidehi Beauty Care, Ahmedabad' },
  notFound: { src: brideProfile, alt: 'Bride in profile with gold jewellery by Vaidehi Beauty Care' },
} satisfies Record<string, SocialImage>;

export interface Moment {
  id: string;
  title: string;
  icon: IconName;
  kicker: string;
  photo?: ImageMetadata;
  items: [string, string][];
  quote: string;
  who: string;
  cta: string;
}

export const moments: Moment[] = [
  {
    id: 'wedding',
    icon: 'calendarHeart',
    title: 'My wedding is coming up',
    kicker: 'Start 3 to 6 months before the date',
    photo: brideSeated,
    items: [
      ['Bridal trial', 'See and tweak your look first'],
      ['Pre-bridal glow facials', 'Golden Glow or Diamond Glow'],
      ['Wedding-day makeup and hair', 'Draping and extensions included'],
      ['Engagement and reception', 'A look for every function'],
      ['Family makeup', 'Mothers, sisters and guests'],
    ],
    quote: 'The main owner, Deepaben, has great knowledge of skin and hair treatment.',
    who: 'Naranpura client',
    cta: 'Plan my bridal look',
  },
  {
    id: 'event',
    icon: 'sparkle',
    title: 'I have a function this weekend',
    kicker: 'Ready in one visit',
    items: [
      ['Blow-dry or curls', 'Spiral, tong curls or ironing'],
      ['Quick facial', 'Instant Glow or Diamond'],
      ['Party makeup and hair', 'For guests and family'],
      ['Threading', 'Eyebrows and upper lip'],
      ['Manicure', 'Chocolate or rose spa'],
    ],
    quote: 'Very professional services, complete make over and very satisfying result.',
    who: 'Kajal S.',
    cta: 'Book for my function',
  },
  {
    id: 'tidy',
    icon: 'eye',
    title: 'Just a quick tidy-up',
    kicker: 'In and out, usually under an hour',
    items: [
      ['Threading', 'Brows, lip, chin or full face'],
      ['Waxing', 'Regular, fruit or gentle 3D wax'],
      ['D-Tan and bleach', 'Face, arms and legs'],
      ['Haircut or trim', 'Straight, U, V or layers'],
      ['Cleanup', 'A fresh face in 40 minutes'],
    ],
    quote: 'Nice environment, good service, good staff, good price.',
    who: 'Naranpura client',
    cta: 'Book a quick visit',
  },
  {
    id: 'hair',
    icon: 'hair',
    title: 'My hair needs some love',
    kicker: 'Start with a hair consultation',
    items: [
      ['Designer haircut', 'Shaped to your face and hair'],
      ['Root touch-up or global colour', 'Matrix, L’Oréal Majirel or INOA'],
      ['Hair spa', 'L’Oréal deep conditioning'],
      ['Hair-fall and dandruff care', 'Treatment plan for your scalp'],
      ['Smoothening and keratin', 'Frizz-free for months'],
    ],
    quote: 'Very good haircut and hair color. The owner explained each and everything very well.',
    who: 'Priyal P.',
    cta: 'Ask about my hair',
  },
  {
    id: 'skin',
    icon: 'drop',
    title: 'My skin needs attention',
    kicker: 'We look at your skin first, then suggest',
    items: [
      ['Acne and pigmentation', 'Treatment courses'],
      ['Anti-ageing facials', 'Skin tightening, Time Expert, Age Lock'],
      ['Under-eye dark circles', 'Focused treatment'],
      ['Sensitive skin', 'Ultra Calm, baby-soft therapy'],
      ['Laser', 'Naranpura studio only'],
    ],
    quote: 'I got my Korean clean-up and my skin was glowing after it. 100% recommend.',
    who: 'Moksha S.',
    cta: 'Ask about my skin',
  },
  {
    id: 'relax',
    icon: 'lotus',
    title: 'I need a proper break',
    kicker: 'Book two hours just for you',
    items: [
      ['Body massage', 'Oil or cream'],
      ['Body polishing', 'Exfoliation, then silky lotion'],
      ['Hydrotherapy', 'Jet tub soak'],
      ['Aroma mani-pedi', 'Frangipani, caramel, winter candle'],
      ['Total Refresher', 'Body polish with a face clean-up'],
    ],
    quote: 'Amazing service and very professional staff. Clean, comfortable atmosphere.',
    who: 'Vidhi K.',
    cta: 'Book my break',
  },
];

export const tickerWords: [string, Moment['id']][] = [
  ['Bridal makeup', 'wedding'],
  ['Korean clean-up', 'event'],
  ['Root touch-up', 'hair'],
  ['Eyebrow threading', 'tidy'],
  ['Diamond facial', 'skin'],
  ['Saree draping', 'wedding'],
  ['Hair spa', 'hair'],
  ['Aroma pedicure', 'relax'],
  ['Engagement look', 'wedding'],
  ['Keratin', 'hair'],
  ['3D wax', 'tidy'],
  ['Body polishing', 'relax'],
];

export const serviceMenu = [
  { heading: 'Threading and waxing', services: 'Eyebrows, forehead, upper lip, chin, neck, side locks, full face. Regular, fruit and 3D wax for arms, legs, underarms, full body and bikini. Bleach and D-Tan.' },
  { heading: 'Facials and skin', services: 'Quick facials, Vitamin C, Hydravitals, Puravitals, organic, skin polishing, anti-ageing, Diamond and Gold luxury, Age Lock with Botox. Acne, pigmentation and dark-circle treatments.' },
  { heading: 'Laser (Naranpura only)', services: 'Laser hair removal and bleach, photo facial, carbon peel, skin rejuvenation and tightening. Pigmentation, melasma, acne, wrinkle, mole, freckle and tattoo removal.' },
  { heading: 'Hands and feet', services: 'Paraffin, orange peel, chocolate, rose spa and ice-cream manicures and pedicures. Aroma range: wine, frangipani, winter candle, caramel, cocktail. Gel, poly gel and acrylic nail extensions. Heel Peel.' },
  { heading: 'Hair', services: 'Cuts from fringes to designer and advanced texturised cuts. Blow-dry, rollers, crimping, curls. Root touch-up, global colour, highlights. Hair spa, keratin, smoothening, re-bonding, perming.' },
  { heading: 'Body spa', services: 'Oil and cream massage, body wrap, body polishing, hydrotherapy jet tub, seaweed treatment, Total Refresher, skin whitening.' },
  { heading: 'Bridal and makeup', services: 'Bridal makeup and hair, trials, engagement and reception looks, sider, party and baby shower makeup, draping, lashes, extensions, family makeup, Golden and Diamond Glow facials.' },
];

export const reviews = [
  { text: 'Very good haircut and hair color. The owner explained each and everything very well.', name: 'Priyal P.', place: 'Naranpura' },
  { text: 'I got my Korean clean-up and my skin was glowing after it. 100% recommend.', name: 'Moksha S.', place: 'Naranpura' },
  { text: 'Amazing service and very professional staff. Clean, comfortable atmosphere and great attention to detail.', name: 'Vidhi K.', place: 'Naranpura' },
  { text: 'The main owner, Deepaben, has great knowledge of skin and hair treatment.', name: 'Google reviewer', place: 'Naranpura' },
  { text: 'Good service, and the staff is also good in work and behaviour.', name: 'Google reviewer', place: 'New Ranip' },
  { text: 'My wife was really happy. The staff was professional, friendly and attentive.', name: 'Ravi P.', place: 'Naranpura' },
];

/**
 * Open questions carried over from the design. Leave these null until confirmed;
 * the page hides them rather than showing placeholder text.
 */
export const pending = {
  /** A line from Deepa, in her own words (About section). */
  deepaQuote: null as string | null,
  /** Portrait of Deepa for the About page. Until set, a bridal photo is shown with a caption. */
  portrait: null as ImageMetadata | null,
};
