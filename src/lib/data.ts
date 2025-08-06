export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Coffee' | 'Pastries';
  image: string;
  ingredients?: string[];
  customization?: {
    label: string;
    options: string[];
  }[];
  isSpecial?: boolean;
  day?: string; // e.g., 'Lunes', 'Martes'
}

export interface Order {
  id: string;
  date: string;
  items: { name: string; quantity: number }[];
  total: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  preferences: string;
  favorites: string[]; // array of product ids
}

const products: Product[] = [
  {
    id: 'c1',
    name: 'Latte Artesanal',
    description: 'Espresso suave con leche vaporizada y un toque de arte latte.',
    price: 4.50,
    category: 'Coffee',
    image: 'https://placehold.co/400x400.png',
    ingredients: ['Espresso', 'Leche Entera', 'Espuma de Leche'],
    customization: [
      { label: 'Tamaño', options: ['Pequeño', 'Mediano', 'Grande'] },
      { label: 'Leche', options: ['Entera', 'Avena', 'Almendra'] }
    ],
    isSpecial: true,
    day: 'Lunes',
  },
  {
    id: 'c2',
    name: 'Espresso Fuerte',
    description: 'Un shot intenso y aromático de nuestro mejor grano de café.',
    price: 3.00,
    category: 'Coffee',
    image: 'https://placehold.co/400x400.png',
    ingredients: ['Café Espresso'],
     customization: [
      { label: 'Tipo', options: ['Simple', 'Doble'] },
    ],
    isSpecial: true,
    day: 'Miércoles',
  },
  {
    id: 'c3',
    name: 'Cappuccino Clásico',
    description: 'El equilibrio perfecto entre espresso, leche vaporizada y espuma.',
    price: 4.25,
    category: 'Coffee',
    image: 'https://placehold.co/400x400.png',
    ingredients: ['Espresso', 'Leche Vaporizada', 'Espuma'],
     customization: [
      { label: 'Tamaño', options: ['Mediano', 'Grande'] },
      { label: 'Extra', options: ['Canela', 'Chocolate en polvo'] }
    ]
  },
  {
    id: 'c4',
    name: 'Cold Brew Suave',
    description: 'Café infusionado en frío durante 12 horas para un sabor suave y achocolatado.',
    price: 5.00,
    category: 'Coffee',
    image: 'https://placehold.co/400x400.png',
    ingredients: ['Café molido grueso', 'Agua fría'],
     customization: [
      { label: 'Tamaño', options: ['Mediano', 'Grande'] },
      { label: 'Toque dulce', options: ['Sin endulzar', 'Vainilla', 'Caramelo'] }
    ],
    isSpecial: true,
    day: 'Viernes',
  },
  {
    id: 'p1',
    name: 'Croissant de Mantequilla',
    description: 'Hojaldrado, tierno y horneado a la perfección cada mañana.',
    price: 3.50,
    category: 'Pastries',
    image: 'https://placehold.co/400x400.png',
    ingredients: ['Harina de trigo', 'Mantequilla', 'Levadura', 'Azúcar', 'Sal'],
    isSpecial: true,
    day: 'Martes',
  },
  {
    id: 'p2',
    name: 'Pain au Chocolat',
    description: 'Un clásico francés con dos barras de chocolate negro en su interior.',
    price: 4.00,
    category: 'Pastries',
    image: 'https://placehold.co/400x400.png',
    ingredients: ['Harina de trigo', 'Mantequilla', 'Chocolate negro', 'Levadura']
  },
  {
    id: 'p3',
    name: 'Galleta con Chips de Chocolate',
    description: 'Crujiente por fuera, suave por dentro y llena de chocolate.',
    price: 2.50,
    category: 'Pastries',
    image: 'https://placehold.co/400x400.png',
    ingredients: ['Harina', 'Mantequilla', 'Azúcar moreno', 'Chips de chocolate'],
    isSpecial: true,
    day: 'Jueves',
  },
  {
    id: 'p4',
    name: 'Tarta de Zanahoria',
    description: 'Esponjosa tarta con frosting de queso crema y nueces.',
    price: 5.50,
    category: 'Pastries',
    image: 'https://placehold.co/400x400.png',
    ingredients: ['Zanahoria', 'Harina', 'Nueces', 'Queso crema', 'Canela']
  }
];

const user: User = {
  id: 'user123',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatar: 'https://placehold.co/100x100.png',
  preferences: 'Le gustan las bebidas calientes no muy dulces y los postres con chocolate.',
  favorites: ['c1', 'p2'],
};

const orders: Order[] = [
  {
    id: 'o1',
    date: '2024-05-20',
    items: [{ name: 'Latte Artesanal', quantity: 1 }, { name: 'Pain au Chocolat', quantity: 1 }],
    total: 8.50,
  },
  {
    id: 'o2',
    date: '2024-05-18',
    items: [{ name: 'Espresso Fuerte', quantity: 2 }],
    total: 6.00,
  },
  {
    id: 'o3',
    date: '2024-05-15',
    items: [{ name: 'Cold Brew Suave', quantity: 1 }, { name: 'Galleta con Chips de Chocolate', quantity: 2 }],
    total: 10.00,
  }
];

export const getProducts = (category?: 'Coffee' | 'Pastries') => {
  if (category) {
    return products.filter(p => p.category === category);
  }
  return products;
}

export const getProductById = (id: string) => {
  return products.find(p => p.id === id);
}

export const getSpecials = () => {
    const dayOfWeek = new Intl.DateTimeFormat('es-ES', { weekday: 'long' }).format(new Date());
    const specials = products.filter(p => p.isSpecial && p.day?.toLowerCase() === dayOfWeek.toLowerCase());
    if (specials.length > 0) {
        return specials;
    }
    // Fallback to any special if none for today
    return products.filter(p => p.isSpecial);
}

export const getDailySpecials = () => {
  const dayOfWeek = new Intl.DateTimeFormat('es-ES', { weekday: 'long' }).format(new Date());
  let specials = products.filter(p => p.isSpecial && p.day && p.day.toLowerCase() === dayOfWeek.toLowerCase());
  
  if (specials.length === 0) {
    // If no special for today, return a random one for weekends, or all for weekdays
    const date = new Date();
    const day = date.getDay(); // Sunday = 0, Saturday = 6
    if (day === 0 || day === 6) {
        const allSpecials = products.filter(p => p.isSpecial);
        return allSpecials.length > 0 ? [allSpecials[Math.floor(Math.random() * allSpecials.length)]] : [];
    }
    specials = products.filter(p => p.isSpecial && p.day);
  }

  return specials;
}


export const getUser = () => {
  return user;
}

export const getOrders = () => {
  return orders;
}

export const getPastOrderNames = (): string[] => {
  const allItems = new Set<string>();
  orders.forEach(order => {
    order.items.forEach(item => {
      allItems.add(item.name);
    });
  });
  return Array.from(allItems);
};


export const getFavoriteProducts = () => {
    return products.filter(p => user.favorites.includes(p.id));
}
