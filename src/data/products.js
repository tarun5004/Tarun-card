// Shared theme colors from the palette reference image.
export const themeColors = {
  praxetiWhite: '#F6F7ED',
  springBud: '#DBE64C',
  midnightMirage: '#001F3F',
  mantis: '#74C365',
  bookGreen: '#00804C',
  nuitBlanche: '#1E488F',
}

// The UI should never show more than this many cards by default.
export const MAX_VISIBLE_PRODUCTS = 20

// Swatch data is used to preview the palette inside the layout.
export const colorPalette = [
  { name: 'Praxeti White', hex: themeColors.praxetiWhite, isDark: false },
  { name: 'Spring Bud', hex: themeColors.springBud, isDark: false },
  { name: 'Midnight Mirage', hex: themeColors.midnightMirage, isDark: true },
  { name: 'Mantis', hex: themeColors.mantis, isDark: false },
  { name: 'Book Green', hex: themeColors.bookGreen, isDark: true },
  { name: 'Nuit Blanche', hex: themeColors.nuitBlanche, isDark: true },
]

// Keeping image URLs in one object makes future replacements easy for beginners.
const productImages = {
  headphones:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
  watch:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
  shoes:
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
  keyboard:
    'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=900&q=80',
  camera:
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
  laptop:
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
  phone:
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
  perfume:
    'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80',
  mug:
    'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80',
  plant:
    'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80',
  chair:
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  notebook:
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80',
  speaker:
    'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=900&q=80',
  controller:
    'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=80',
  backpack:
    'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=80',
  lamp:
    'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
  bottle:
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80',
  coffee:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  earbuds:
    'https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=900&q=80',
  sunglasses:
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
}

/*
  Product field guide:
  - id: unique value used by React list rendering
  - name: main title shown on the card
  - category: short badge label
  - price: number formatted into INR in the card component
  - image: product image source
  - description: quick helper text for the user
  - accentColor: shared palette color for the badge, button, and price
*/
export const productCatalog = [
  {
    id: 1,
    name: 'Aura Headphones',
    category: 'Audio',
    price: 4999,
    image: productImages.headphones,
    description: 'Soft-cushion wireless headphones for music, study time, and long calls.',
    accentColor: themeColors.nuitBlanche,
  },
  {
    id: 2,
    name: 'Pulse Smart Watch',
    category: 'Wearables',
    price: 6999,
    image: productImages.watch,
    description: 'A clean everyday smart watch with fitness tracking and message alerts.',
    accentColor: themeColors.midnightMirage,
  },
  {
    id: 3,
    name: 'Street Runner Sneakers',
    category: 'Fashion',
    price: 5299,
    image: productImages.shoes,
    description: 'Comfort-focused sneakers built for daily wear and casual street styling.',
    accentColor: themeColors.bookGreen,
  },
  {
    id: 4,
    name: 'TypeFlow Keyboard',
    category: 'Accessories',
    price: 3599,
    image: productImages.keyboard,
    description: 'Compact keyboard with a neat layout that works well for coding sessions.',
    accentColor: themeColors.midnightMirage,
  },
  {
    id: 5,
    name: 'Snap Pro Camera',
    category: 'Photography',
    price: 32499,
    image: productImages.camera,
    description: 'A portable camera option for creators who want crisp travel photography.',
    accentColor: themeColors.nuitBlanche,
  },
  {
    id: 6,
    name: 'CloudBook Laptop',
    category: 'Computing',
    price: 68999,
    image: productImages.laptop,
    description: 'Lightweight laptop designed for browsing, writing, and day-to-day work.',
    accentColor: themeColors.midnightMirage,
  },
  {
    id: 7,
    name: 'Pocket Smart Phone',
    category: 'Mobiles',
    price: 28999,
    image: productImages.phone,
    description: 'Slim smartphone with a bright display and dependable daily performance.',
    accentColor: themeColors.nuitBlanche,
  },
  {
    id: 8,
    name: 'Signature Perfume',
    category: 'Beauty',
    price: 2499,
    image: productImages.perfume,
    description: 'A fresh fragrance pick with a premium bottle and subtle daily profile.',
    accentColor: themeColors.bookGreen,
  },
  {
    id: 9,
    name: 'Stoneware Travel Mug',
    category: 'Lifestyle',
    price: 1199,
    image: productImages.mug,
    description: 'A stylish mug that keeps your desk setup clean and your drink nearby.',
    accentColor: themeColors.mantis,
  },
  {
    id: 10,
    name: 'Leafy Desk Plant',
    category: 'Decor',
    price: 899,
    image: productImages.plant,
    description: 'Small tabletop greenery that instantly adds life to a work corner.',
    accentColor: themeColors.bookGreen,
  },
  {
    id: 11,
    name: 'Comfort Office Chair',
    category: 'Furniture',
    price: 12999,
    image: productImages.chair,
    description: 'A supportive office chair made for longer sitting hours and better posture.',
    accentColor: themeColors.midnightMirage,
  },
  {
    id: 12,
    name: 'Daily Notes Journal',
    category: 'Stationery',
    price: 599,
    image: productImages.notebook,
    description: 'A simple ruled notebook for planning tasks, ideas, and quick meeting notes.',
    accentColor: themeColors.nuitBlanche,
  },
  {
    id: 13,
    name: 'Bass Boost Speaker',
    category: 'Audio',
    price: 4599,
    image: productImages.speaker,
    description: 'A portable speaker with rich sound for room sessions and weekend listening.',
    accentColor: themeColors.bookGreen,
  },
  {
    id: 14,
    name: 'Game Zone Controller',
    category: 'Gaming',
    price: 3799,
    image: productImages.controller,
    description: 'Ergonomic gaming controller designed for quick reactions and longer play.',
    accentColor: themeColors.nuitBlanche,
  },
  {
    id: 15,
    name: 'Trail Pack Backpack',
    category: 'Travel',
    price: 2699,
    image: productImages.backpack,
    description: 'A roomy backpack that handles college, office, and short travel days.',
    accentColor: themeColors.midnightMirage,
  },
  {
    id: 16,
    name: 'Glow Desk Lamp',
    category: 'Home Office',
    price: 2199,
    image: productImages.lamp,
    description: 'Warm task lighting that helps reading, studying, and late-night work.',
    accentColor: themeColors.bookGreen,
  },
  {
    id: 17,
    name: 'Fit Water Bottle',
    category: 'Fitness',
    price: 999,
    image: productImages.bottle,
    description: 'A gym-friendly water bottle with a clean grip and everyday durability.',
    accentColor: themeColors.mantis,
  },
  {
    id: 18,
    name: 'Brew Coffee Maker',
    category: 'Kitchen',
    price: 5499,
    image: productImages.coffee,
    description: 'A compact coffee setup for quick morning brews and smooth desk breaks.',
    accentColor: themeColors.midnightMirage,
  },
  {
    id: 19,
    name: 'Air Mini Earbuds',
    category: 'Audio',
    price: 2999,
    image: productImages.earbuds,
    description: 'Pocket-sized earbuds with lightweight comfort and easy touch controls.',
    accentColor: themeColors.nuitBlanche,
  },
  {
    id: 20,
    name: 'Solar Shades',
    category: 'Fashion',
    price: 1599,
    image: productImages.sunglasses,
    description: 'Classic sunglasses that finish casual outfits with a sharp summer look.',
    accentColor: themeColors.bookGreen,
  },
]
