import type { IconName } from './icons';

export interface ServiceGroup { heading: string; items: ([string] | [string, string])[] }
export interface ServiceCategory {
  id: string;
  title: string;
  icon: IconName;
  intro: string;
  bridal?: boolean;
  /** Offered at one studio only: show only that studio's call button. */
  only?: 'naranpura' | 'ranip';
  groups: ServiceGroup[];
}

export const services: ServiceCategory[] = [
  {
    id: 'hair',
    title: 'Hair',
    icon: 'hair',
    intro: 'Cuts shaped to your face, colour with L’Oréal and Matrix, and treatments that fix the problem, not just the look.',
    groups: [
      {
        heading: 'Haircuts',
        items: [
          ['Fringes, bangs and flicks'],
          ['Straight, U, V and round cuts', 'Gives shape to the ends of the hair.'],
          ['Step and layer cuts'],
          ['Designer haircut', 'Cut to your face shape, hair length, texture and growth.'],
          ['Advanced haircut', 'Texturising technique for bouncy, lighter-looking hair.'],
          ['Kids’ haircuts', 'Baby and stylish baby cuts.'],
        ],
      },
      {
        heading: 'Styling',
        items: [
          ['Hair wash with relaxing massage', 'With or without conditioning.'],
          ['Blow-dry', 'Finished to suit your cut.'],
          ['Hot rollers, crimping and ironing'],
          ['Spiral and tong curls'],
        ],
      },
      {
        heading: 'Colour',
        items: [
          ['Root touch-up', 'Matrix, L’Oréal Majirel or INOA, or your own product.'],
          ['Global colour'],
          ['Highlights', 'Crown streaks, full streaks or creative highlights.'],
        ],
      },
      {
        heading: 'Treatments',
        items: [
          ['Hair spa', 'V-Spa, classic and L’Oréal hair spa.'],
          ['Deep conditioning', 'L’Oréal Power-Dose.'],
          ['Anti-dandruff and hair-fall care', 'Planned around your scalp.'],
          ['Royal Spa and Power Spa'],
          ['Smoothening, straightening and re-bonding'],
          ['Keratin and crystal spa'],
          ['Perming'],
        ],
      },
    ],
  },
  {
    id: 'skin',
    title: 'Facials and skin',
    icon: 'drop',
    intro: 'Facials chosen for your skin type, from a quick glow to a full anti-ageing course.',
    groups: [
      {
        heading: 'Quick facials',
        items: [
          ['Regular, refreshing and herbal'],
          ['Instant Glow and Glow & Fair', 'A fast glow before an event.'],
          ['Skin polishing', 'For an instant result.'],
          ['Ultra Calm', 'For sensitive skin.'],
          ['Diamond and gold luxury'],
        ],
      },
      {
        heading: 'Classic facials',
        items: [
          ['Refreshing facial', 'Deep cleans and balances the skin, leaving it refreshed and hydrated.'],
          ['Hydravitals and Puravitals', 'For normal-to-dry and normal-to-oily skin.'],
          ['Vitamin C facial', 'Restores skin after sun, wind and cold.'],
          ['Organic Rejuvina and Hydra Nourish', 'De-stressing for oily skin, moisture surge for dry skin.'],
          ['Special sensitive-skin facial', 'Baby-soft therapy for delicate skin.'],
        ],
      },
      {
        heading: 'Advanced and anti-ageing',
        items: [
          ['Anti-ageing facial', 'Multi-vitamin treatment for acne and ageing skin.'],
          ['Skin tightening', 'Recommended for wrinkled and sagging skin.'],
          ['Time Expert', 'For fine lines and wrinkles.'],
          ['Age Lock with Botox action', 'Lifts, smooths and nourishes stressed skin.'],
          ['Meladerm complexion boost', 'For all skin types.'],
        ],
      },
      {
        heading: 'Treatments',
        items: [
          ['Acne and adult acne'],
          ['Pigmentation'],
          ['Under-eye dark circles'],
          ['Dark underarms'],
          ['Laser treatments', 'Naranpura studio only. See the Laser section below.'],
        ],
      },
    ],
  },
  {
    id: 'laser',
    title: 'Laser',
    icon: 'sparkle',
    intro: 'Available at our Naranpura studio only. Every laser treatment starts with a consultation to check it suits your skin.',
    only: 'naranpura',
    groups: [
      {
        heading: 'Hair',
        items: [
          ['Laser hair removal', 'Face, underarms, arms, legs or full body.'],
          ['Laser hair bleach', 'Lightens fine facial hair.'],
        ],
      },
      {
        heading: 'Skin',
        items: [
          ['Laser photo facial'],
          ['Carbon peel', 'Deep cleans pores and brightens.'],
          ['Skin rejuvenation'],
          ['Skin tightening'],
          ['Skin glow'],
        ],
      },
      {
        heading: 'Removal',
        items: [
          ['Pigmentation and melasma'],
          ['Acne and acne marks'],
          ['Wrinkles'],
          ['Moles and freckles'],
          ['Nevus of Ota'],
          ['Tattoo removal'],
        ],
      },
    ],
  },
  {
    id: 'removal',
    title: 'Threading and waxing',
    icon: 'eye',
    intro: 'Quick, hygienic hair removal, with gentler options for sensitive skin.',
    groups: [
      {
        heading: 'Threading',
        items: [
          ['Eyebrows, forehead and upper lip'],
          ['Chin, neck, cheeks and side locks'],
          ['Full face', 'With cold compression or a cooling pack.'],
        ],
      },
      {
        heading: 'Waxing',
        items: [
          ['Regular wax'],
          ['Fruit wax', 'Kinder to the skin than regular wax.'],
          ['3D wax', 'The gentlest option, for sensitive skin.'],
          ['Arms, legs and underarms'],
          ['Full wax', 'Hands, legs and underarms together.'],
          ['Bikini wax', 'In a private room.'],
        ],
      },
      {
        heading: 'Bleach and D-Tan',
        items: [
          ['Bleach', 'Face and body.'],
          ['D-Tan', 'Including Vaidehi’s special D-Tan.'],
        ],
      },
    ],
  },
  {
    id: 'hands',
    title: 'Hands and feet',
    icon: 'hands',
    intro: 'Manicures and pedicures that feel like a treat, plus real care for tired feet.',
    groups: [
      {
        heading: 'Spa range',
        items: [
          ['Paraffin'],
          ['Orange peel and skin polishing'],
          ['Herbal and rose spa'],
          ['Chocolate'],
          ['Ice-cream spa'],
          ['SLG', 'Our most indulgent ritual.'],
        ],
      },
      {
        heading: 'Aroma range',
        items: [
          ['Basic and wine (vino)'],
          ['Aroma and whitening'],
          ['Frangipani'],
          ['Winter candle aroma'],
          ['Caramel and cocktail'],
        ],
      },
      {
        heading: 'Nail extensions',
        items: [
          ['Gel extensions'],
          ['Poly gel extensions'],
          ['Acrylic extensions'],
          ['Removals', 'Gel extensions, gel polish and press-ons, removed safely.'],
        ],
      },
      {
        heading: 'Foot care',
        items: [
          ['Heel Peel', 'Removes calluses and cracked skin without razor scraping, leaving feet soft.'],
        ],
      },
    ],
  },
  {
    id: 'body',
    title: 'Body spa',
    icon: 'lotus',
    intro: 'Time out for the whole body.',
    groups: [
      {
        heading: 'Treatments',
        items: [
          ['Body massage', 'Oil or cream.'],
          ['Body wrapping'],
          ['Body polishing', 'An exfoliating polish, a refreshing bath, then a softening lotion.'],
          ['Hydrotherapy', 'A soak in a therapeutic jet tub with skin-softening additives.'],
          ['Seaweed body treatment', 'A full-body seaweed mask, then a massage with seaweed cream.'],
          ['Total Refresher', 'Body exfoliation with a mini hydrating face clean-up.'],
        ],
      },
      {
        heading: 'Skin whitening',
        items: [
          ['Skin whitening with peel'],
          ['Bridal special skin whitening', 'Planned into the pre-bridal weeks.'],
        ],
      },
    ],
  },
  {
    id: 'bridal',
    title: 'Bridal and makeup',
    icon: 'calendarHeart',
    intro: 'Planned with you, from the first trial to the last function.',
    bridal: true,
    groups: [
      {
        heading: 'For the bride',
        items: [
          ['Bridal makeup and hair', 'Wedding-day look with draping.'],
          ['Bridal trial'],
          ['Engagement bridal makeup'],
          ['Reception looks'],
          ['Golden Glow and Diamond Glow facials', 'Our bridal facials, in the weeks before the wedding.'],
        ],
      },
      {
        heading: 'For everyone',
        items: [
          ['Party makeup and hair'],
          ['Sider makeup', 'For bridesmaids and close family.'],
          ['Baby shower makeup'],
          ['Saree and dupatta draping'],
          ['Lashes and hair extensions'],
          ['Family makeup', 'Mothers, sisters and guests.'],
        ],
      },
    ],
  },
];
