import { getProductPrice } from '@/lib/pricing';

export type Product = {
  name: string;
  /** Basename of the jar image in /public/products (served as .webp, .png kept as source). */
  file: string;
  category: string;
  note: string;
  description: string;
  uses: string[];
  color: string;
  price?: number;
};

const catalogue: Omit<Product, 'price'>[] = [
  {
    name: 'Turmeric',
    file: 'turmeric',
    category: 'Spice powders',
    note: 'Golden colour. Earthy warmth.',
    description: 'A vibrant everyday ingredient for curries, seasoning blends and food manufacturing.',
    uses: ['Curries', 'Seasoning blends', 'Food manufacturing'],
    color: '#ffae00',
  },
  {
    name: 'Green Chilli',
    file: 'green-chilli',
    category: 'Vegetable powders',
    note: 'Fresh character. Bold heat.',
    description: 'Bring the distinctive flavour of green chillies to sauces, snacks and savoury blends.',
    uses: ['Sauces', 'Snacks', 'Savoury blends'],
    color: '#4fa82a',
  },
  {
    name: 'Tomato',
    file: 'tomato',
    category: 'Vegetable powders',
    note: 'Rich colour. Savoury depth.',
    description: 'A versatile pantry ingredient for soups, sauces, seasonings and your next culinary idea.',
    uses: ['Soups', 'Sauces', 'Seasonings'],
    color: '#f2482e',
  },
  {
    name: 'Ginger',
    file: 'ginger',
    category: 'Spice powders',
    note: 'Warming spice. Beautiful aroma.',
    description: 'Distinctive ginger flavour for beverages, bakery creations and seasoning applications.',
    uses: ['Beverages', 'Bakery', 'Seasonings'],
    color: '#e9962b',
  },
  {
    name: 'Moringa',
    file: 'moringa',
    category: 'Leaf powders',
    note: 'Leafy green. Gently earthy.',
    description: 'Finely ground moringa leaves with a vibrant green colour for drinks, soups and everyday recipes.',
    uses: ['Smoothies', 'Teas & lattes', 'Soups'],
    color: '#2fae4a',
  },
  {
    name: 'Onion',
    file: 'onion',
    category: 'Vegetable powders',
    note: 'Rich aroma. Enhances taste.',
    description: 'A savoury pantry essential for gravies, seasonings, snacks and ready-to-cook blends.',
    uses: ['Gravies', 'Seasonings', 'Snack coatings'],
    color: '#d6336c',
  },
];

export const products: Product[] = catalogue.map(product => ({ ...product, price: getProductPrice(product.name) }));
