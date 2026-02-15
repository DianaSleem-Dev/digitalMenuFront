
export const INITIAL_CATEGORIES = [
  { id: '1', name: 'Appetizers', icon: '🥗' },
  { id: '2', name: 'Main Courses', icon: '🍝' },
  { id: '3', name: 'Desserts', icon: '🍰' },
  { id: '4', name: 'Beverages', icon: '🍷' },
  { id: '5', name: 'Specials', icon: '✨' },
];

export const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    name: 'Truffle Mac & Cheese',
    description: 'Creamy artisanal pasta with black truffle oil and five-cheese blend.',
    price: 18.50,
    categoryId: '2',
    imageUrl: 'https://picsum.photos/seed/mac/600/400',
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: 'p2',
    name: 'Bruschetta Pomodoro',
    description: 'Toasted sourdough topped with vine-ripened tomatoes, basil, and balsamic glaze.',
    price: 12.00,
    categoryId: '1',
    imageUrl: 'https://picsum.photos/seed/bruschetta/600/400',
    isAvailable: true,
  },
  {
    id: 'p3',
    name: 'Lava Chocolate Cake',
    description: 'Warm dark chocolate cake with a molten center, served with vanilla bean gelato.',
    price: 9.50,
    categoryId: '3',
    imageUrl: 'https://picsum.photos/seed/cake/600/400',
    isAvailable: true,
    isFeatured: true,
  },
  {
    id: 'p4',
    name: 'Vintage Red Blend',
    description: 'A full-bodied red with notes of oak and dark berries.',
    price: 45.00,
    categoryId: '4',
    imageUrl: 'https://picsum.photos/seed/wine/600/400',
    isAvailable: true,
  },
];
