export type HoodieSilhouette = 'oversized' | 'slimfit' | 'cropped';

export interface HoodieItem {
  id: string;
  name: string;
  series: string;
  price: number;
  graphicType:
    | 'jjk-shrine'
    | 'jjk-void'
    | 'berserk-brand'
    | 'berserk-relic'
    | 'dbz-instinct'
    | 'dbz-hakai'
    | 'op-sun-god'
    | 'op-straw-hat'
    | 'op-room'
    | 'bespoke'
    | string;
  defaultColor: string;
  availableColors: string[];
  description?: string;
  hasFrontDesign?: boolean;
  frontImage?: string;
  backImage?: string;
  modelImage?: string;
  customArtworkUrl?: string;
  silhouette?: HoodieSilhouette;
  tags?: string[];
  graphicPosition?: { x: number; y: number; scale?: number };
  inventory?: Record<string, Record<'S' | 'M' | 'L' | 'XL' | 'XXL', number>>;
}

export const createDefaultInventory = (
  colors: string[],
  defaultQty = 15
): Record<string, Record<'S' | 'M' | 'L' | 'XL' | 'XXL', number>> => {
  const inv: Record<string, Record<'S' | 'M' | 'L' | 'XL' | 'XXL', number>> = {};
  colors.forEach((col) => {
    inv[col] = {
      S: defaultQty,
      M: defaultQty,
      L: defaultQty,
      XL: defaultQty,
      XXL: defaultQty,
    };
  });
  return inv;
};

export interface CouponCode {
  code: string;
  discountPercent: number;
  description: string;
}

export const ACTIVE_COUPONS: CouponCode[] = [
  { code: 'RELEASE15', discountPercent: 15, description: '15% Off - Release List Exclusive' },
  { code: 'JEEXERS10', discountPercent: 10, description: '10% Off Welcome Pass' },
  { code: 'PREBOOK20', discountPercent: 20, description: '20% Off Pre-Booking & VIP Access' },
];

export const HOODIE_COLLECTION: HoodieItem[] = [
  // 1. Jujutsu Kaisen Series
  {
    id: 'jjk-01',
    name: 'SHRINE DOMAIN',
    series: 'JJK',
    price: 185,
    graphicType: 'jjk-shrine',
    defaultColor: 'onyx',
    availableColors: ['onyx', 'charcoal', 'mud', 'crimson', 'bone'],
    description: 'Malevolent Shrine architectural torii bone lattice brush discharge on heavyweight cotton fleece.',
    hasFrontDesign: true,
    silhouette: 'oversized',
    frontImage: '/images/products/jjk-01-front.jpg',
    backImage: '/images/products/jjk-01-back.jpg',
    modelImage: '/images/products/jjk-01-model.jpg',
  },
  {
    id: 'jjk-02',
    name: 'INFINITY VOID',
    series: 'JJK',
    price: 185,
    graphicType: 'jjk-void',
    defaultColor: 'charcoal',
    availableColors: ['onyx', 'charcoal', 'bone', 'moss'],
    description: 'Limitless ocular singularity vortex discharge with negative space horizon.',
    hasFrontDesign: true,
    silhouette: 'slimfit',
    frontImage: '/images/products/jjk-02-front.jpg',
    backImage: '/images/products/jjk-02-back.jpg',
    modelImage: '/images/products/jjk-02-model.jpg',
  },
  {
    id: 'jjk-03',
    name: 'SUKUNA FLAME',
    series: 'JJK',
    price: 190,
    graphicType: 'jjk-shrine',
    defaultColor: 'crimson',
    availableColors: ['crimson', 'onyx', 'mud'],
    description: 'Fuga thermal pyroclastic flame arrow brushwork spanning the spine and cowl.',
    hasFrontDesign: false,
    silhouette: 'cropped',
    frontImage: '/images/products/jjk-03-front.jpg',
    backImage: '/images/products/jjk-03-back.jpg',
    modelImage: '/images/products/jjk-03-model.jpg',
  },
  {
    id: 'jjk-04',
    name: 'CURSED ENERGY RESIDUE',
    series: 'JJK',
    price: 180,
    graphicType: 'jjk-void',
    defaultColor: 'bone',
    availableColors: ['bone', 'onyx', 'charcoal'],
    description: 'Deep cobalt pigment spill with raw discharge edges on heavyweight cotton fleece.',
    hasFrontDesign: true,
    silhouette: 'oversized',
    frontImage: '/images/products/jjk-04-front.jpg',
    backImage: '/images/products/jjk-04-back.jpg',
    modelImage: '/images/products/jjk-04-model.jpg',
  },

  // 2. Berserk Eclipse Artifacts
  {
    id: 'berserk-01',
    name: 'ECLIPSE BRAND',
    series: 'BERSERK',
    price: 195,
    graphicType: 'berserk-brand',
    defaultColor: 'crimson',
    availableColors: ['crimson', 'onyx', 'mud', 'charcoal'],
    description: 'Brand of Sacrifice bleed sigil centered on the upper spine. Hand-mixed iron oxide.',
    hasFrontDesign: true,
    silhouette: 'slimfit',
    frontImage: '/images/products/berserk-01-front.jpg',
    backImage: '/images/products/berserk-01-back.jpg',
    modelImage: '/images/products/berserk-01-model.jpg',
  },
  {
    id: 'berserk-02',
    name: 'DRAGONSLAYER',
    series: 'BERSERK',
    price: 195,
    graphicType: 'berserk-relic',
    defaultColor: 'mud',
    availableColors: ['onyx', 'mud', 'charcoal', 'bone'],
    description: 'Raw black iron monumental slab silhouette hand-stenciled with pumice wash.',
    hasFrontDesign: false,
    silhouette: 'cropped',
    frontImage: '/images/products/berserk-02-front.jpg',
    backImage: '/images/products/berserk-02-back.jpg',
    modelImage: '/images/products/berserk-02-model.jpg',
  },
  {
    id: 'berserk-03',
    name: 'BERSERKER ARMOR',
    series: 'BERSERK',
    price: 205,
    graphicType: 'berserk-brand',
    defaultColor: 'onyx',
    availableColors: ['onyx', 'charcoal'],
    description: 'Ominous canine jaw helm geometry with blood-red eye slit brush calligraphy.',
    hasFrontDesign: true,
    silhouette: 'oversized',
    frontImage: '/images/products/berserk-03-front.jpg',
    backImage: '/images/products/berserk-03-back.jpg',
    modelImage: '/images/products/berserk-03-model.jpg',
  },
  {
    id: 'berserk-04',
    name: 'FEMTO ECLIPSE',
    series: 'BERSERK',
    price: 200,
    graphicType: 'berserk-relic',
    defaultColor: 'charcoal',
    availableColors: ['charcoal', 'onyx', 'crimson'],
    description: 'Corrupted avian wings wrapped around the rib cage in cracked discharge ink.',
    hasFrontDesign: false,
    silhouette: 'slimfit',
    frontImage: '/images/products/berserk-04-front.jpg',
    backImage: '/images/products/berserk-04-back.jpg',
    modelImage: '/images/products/berserk-04-model.jpg',
  },

  // 3. Dragon Ball Super Series
  {
    id: 'dbs-01',
    name: 'ULTRA INSTINCT',
    series: 'DBS',
    price: 190,
    graphicType: 'dbz-instinct',
    defaultColor: 'bone',
    availableColors: ['bone', 'onyx', 'charcoal', 'moss'],
    description: 'Autonomous silver ki heat ripples radiating from the scapula to the shoulders.',
    hasFrontDesign: true,
    silhouette: 'cropped',
    frontImage: '/images/products/dbs-01-front.jpg',
    backImage: '/images/products/dbs-01-back.jpg',
    modelImage: '/images/products/dbs-01-model.jpg',
  },
  {
    id: 'dbs-02',
    name: 'HAKAI DESTRUCTION',
    series: 'DBS',
    price: 190,
    graphicType: 'dbz-hakai',
    defaultColor: 'onyx',
    availableColors: ['onyx', 'crimson', 'charcoal', 'bone'],
    description: 'Sphere of total molecular deletion in rich violet discharge and charcoal base.',
    hasFrontDesign: true,
    silhouette: 'oversized',
    frontImage: '/images/products/dbs-02-front.jpg',
    backImage: '/images/products/dbs-02-back.jpg',
    modelImage: '/images/products/dbs-02-model.jpg',
  },
  {
    id: 'dbs-03',
    name: 'ULTRA EGO',
    series: 'DBS',
    price: 195,
    graphicType: 'dbz-hakai',
    defaultColor: 'mud',
    availableColors: ['mud', 'onyx', 'crimson'],
    description: 'Battle damage kinetic energy arcs and Hakai flame aura across the drape.',
    hasFrontDesign: false,
    silhouette: 'slimfit',
    frontImage: '/images/products/dbs-03-front.jpg',
    backImage: '/images/products/dbs-03-back.jpg',
    modelImage: '/images/products/dbs-03-model.jpg',
  },
  {
    id: 'dbs-04',
    name: 'SUPER SAIYAN GOD',
    series: 'DBS',
    price: 185,
    graphicType: 'dbz-instinct',
    defaultColor: 'crimson',
    availableColors: ['crimson', 'bone', 'onyx'],
    description: 'Crimson deity solar flame strokes cured with high-density mineral wash.',
    hasFrontDesign: true,
    silhouette: 'cropped',
    frontImage: '/images/products/dbs-04-front.jpg',
    backImage: '/images/products/dbs-04-back.jpg',
    modelImage: '/images/products/dbs-04-model.jpg',
  },

  // 4. One Piece Archive (NEW)
  {
    id: 'op-01',
    name: 'SUN GOD NIKA',
    series: 'ONE-PIECE',
    price: 195,
    graphicType: 'op-sun-god',
    defaultColor: 'bone',
    availableColors: ['bone', 'onyx', 'crimson', 'moss'],
    description: 'Drums of Liberation mythic cloud spiral sash with euphoric white sun aura.',
    hasFrontDesign: true,
    silhouette: 'oversized',
    frontImage: '/images/products/op-01-front.jpg',
    backImage: '/images/products/op-01-back.jpg',
    modelImage: '/images/products/op-01-model.jpg',
  },
  {
    id: 'op-02',
    name: 'STRAW HAT ARCHIVE',
    series: 'ONE-PIECE',
    price: 190,
    graphicType: 'op-straw-hat',
    defaultColor: 'mud',
    availableColors: ['mud', 'onyx', 'bone', 'charcoal'],
    description: 'Minimalist red-ribbon woven straw crest with distressed crossed skull stencils.',
    hasFrontDesign: true,
    silhouette: 'slimfit',
    frontImage: '/images/products/op-02-front.jpg',
    backImage: '/images/products/op-02-back.jpg',
    modelImage: '/images/products/op-02-model.jpg',
  },
  {
    id: 'op-03',
    name: 'ROOM TACT AMBUSH',
    series: 'ONE-PIECE',
    price: 200,
    graphicType: 'op-room',
    defaultColor: 'onyx',
    availableColors: ['onyx', 'charcoal', 'bone'],
    description: 'Surgeon of Death spatial spherical boundary matrix and nodachi strike lines.',
    hasFrontDesign: true,
    silhouette: 'cropped',
    frontImage: '/images/products/op-03-front.jpg',
    backImage: '/images/products/op-03-back.jpg',
    modelImage: '/images/products/op-03-model.jpg',
  },
  {
    id: 'op-04',
    name: 'GEAR 5 FREEDOM',
    series: 'ONE-PIECE',
    price: 210,
    graphicType: 'op-sun-god',
    defaultColor: 'charcoal',
    availableColors: ['charcoal', 'bone', 'onyx'],
    description: 'Cartoon physics kinetic rubberized impact ripple discharge in pigment cream.',
    hasFrontDesign: false,
    silhouette: 'oversized',
    frontImage: '/images/products/op-04-front.jpg',
    backImage: '/images/products/op-04-back.jpg',
    modelImage: '/images/products/op-04-model.jpg',
  },

  // 5. Archival & Bespoke Artifacts
  {
    id: 'arch-01',
    name: 'SUKUNA KING OF CURSES',
    series: 'JJK',
    price: 210,
    graphicType: 'jjk-shrine',
    defaultColor: 'onyx',
    availableColors: ['onyx', 'bone', 'crimson'],
    description: 'Complete bodily cursed tattoo iconography etched directly into heavyweight cotton fleece.',
    hasFrontDesign: true,
    silhouette: 'slimfit',
    frontImage: '/images/products/arch-01-front.jpg',
    backImage: '/images/products/arch-01-back.jpg',
    modelImage: '/images/products/arch-01-model.jpg',
  },
  {
    id: 'arch-02',
    name: 'SKULL KNIGHT TALISMAN',
    series: 'BERSERK',
    price: 215,
    graphicType: 'berserk-relic',
    defaultColor: 'bone',
    availableColors: ['bone', 'charcoal', 'mud'],
    description: 'Thorny rose and skeletal equine crest stamped with oxidized graphite pigment.',
    hasFrontDesign: true,
    silhouette: 'cropped',
    frontImage: '/images/products/arch-02-front.jpg',
    backImage: '/images/products/arch-02-back.jpg',
    modelImage: '/images/products/arch-02-model.jpg',
  },
  {
    id: 'arch-03',
    name: 'SHENRON CELESTIAL',
    series: 'DBS',
    price: 210,
    graphicType: 'dbz-instinct',
    defaultColor: 'moss',
    availableColors: ['moss', 'onyx', 'bone'],
    description: 'Imperial emerald dragon scale brush strokes spiraling around the cowl hood.',
    hasFrontDesign: false,
    silhouette: 'oversized',
    frontImage: '/images/products/arch-03-front.jpg',
    backImage: '/images/products/arch-03-back.jpg',
    modelImage: '/images/products/arch-03-model.jpg',
  },
  {
    id: 'arch-04',
    name: '1-OF-1 CUSTOM HOODIE COMMISSION',
    series: 'CUSTOM',
    price: 260,
    graphicType: 'bespoke',
    defaultColor: 'mud',
    availableColors: ['onyx', 'bone', 'mud', 'charcoal', 'moss', 'crimson'],
    description: 'Client commission crafted with custom artwork, placement and high-density soft inks.',
    hasFrontDesign: true,
    silhouette: 'slimfit',
    frontImage: '/images/products/arch-04-front.jpg',
    backImage: '/images/products/arch-04-back.jpg',
    modelImage: '/images/products/arch-04-model.jpg',
  },
];

export const getActiveCatalog = (): HoodieItem[] => {
  let list: HoodieItem[] = HOODIE_COLLECTION;
  try {
    const saved = localStorage.getItem('jeexers_catalog_live') || localStorage.getItem('jeexers_custom_catalog');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        list = parsed;
      }
    }
  } catch {
    // fallback
  }

  // Ensure all items have silhouette, front/back/model images, tags and inventory initialized
  return list.map((item, idx) => {
    const baseItem = HOODIE_COLLECTION.find((h) => h.id === item.id);
    return {
      ...item,
      frontImage: item.frontImage || baseItem?.frontImage,
      backImage: item.backImage || baseItem?.backImage,
      modelImage: item.modelImage || baseItem?.modelImage,
      silhouette:
        item.silhouette ||
        baseItem?.silhouette ||
        (idx % 3 === 0 ? 'oversized' : idx % 3 === 1 ? 'slimfit' : 'cropped'),
      tags: item.tags || [
        item.series.toLowerCase(),
        item.name.toLowerCase().split(' ')[0],
        idx % 3 === 0 ? 'oversized' : idx % 3 === 1 ? 'slimfit' : 'cropped',
        item.hasFrontDesign ? 'dual-print' : 'back-print',
      ],
      inventory: item.inventory || createDefaultInventory(item.availableColors, 12),
    };
  });
};

export const saveActiveCatalog = (items: HoodieItem[]) => {
  try {
    localStorage.setItem('jeexers_catalog_live', JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('jeexers-catalog-updated', { detail: items }));
  } catch (err) {
    console.error('Failed to save catalog to localStorage', err);
  }
};
