export type MenuCategory = 'Plov' | 'Salads' | 'Drinks';

export type MenuItem = {
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  prepMinutes: number;
};

export const menuItems: MenuItem[] = [
  {
    name: 'Traditional Plov',
    category: 'Plov',
    description: 'A hearty rice dish with tender beef, carrots, and fragrant spices.',
    price: 45000,
    prepMinutes: 60,
  },
  {
    name: 'Lamb Plov',
    category: 'Plov',
    description: 'Slow-cooked lamb with rice, carrots, and traditional spices.',
    price: 52000,
    prepMinutes: 70,
  },
  {
    name: 'Achichuk',
    category: 'Salads',
    description: 'A fresh salad of thinly sliced tomatoes, onions, and herbs.',
    price: 18000,
    prepMinutes: 10,
  },
  {
    name: 'Garden Salad',
    category: 'Salads',
    description: 'Crisp seasonal vegetables with a light herb dressing.',
    price: 22000,
    prepMinutes: 12,
  },
  {
    name: 'Tea',
    category: 'Drinks',
    description: 'A pot of freshly brewed traditional black tea.',
    price: 8000,
    prepMinutes: 5,
  },
  {
    name: 'Lemonade',
    category: 'Drinks',
    description: 'A cool, refreshing house-made lemonade.',
    price: 15000,
    prepMinutes: 5,
  },
];

export function formatPrice(price: number) {
  return `${price.toLocaleString('en-US').replace(/,/g, ' ')} UZS`;
}
