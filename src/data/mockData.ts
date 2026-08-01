import { Country, Recipe, BlogPost, Testimonial, Continent } from '@/types/data';
export const mockCountries: Country[] = [
  {
    id: 'it',
    name: 'Italy',
    slug: 'italy',
    continent: 'Europe',
    flagEmoji: '🇮🇹',
    imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=800',
    description: 'A Mediterranean gem known for its art, history, and unparalleled culinary heritage.',
    cuisineDescription: 'Characterized by its simplicity, fresh ingredients, and regional diversity.',
    history: 'From the Roman Empire to the Renaissance, Italy has shaped Western civilization and global gastronomy for millennia.',
    climate: 'Predominantly Mediterranean; Alpine in the far north; hot and dry in the south.',
    topIngredients: ['Extra Virgin Olive Oil', 'San Marzano Tomatoes', 'Parmigiano Reggiano', 'Fresh Basil'],
    recipeCount: 45
  },
  {
    id: 'jp',
    name: 'Japan',
    slug: 'japan',
    continent: 'Asia',
    flagEmoji: '🇯🇵',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800',
    description: 'An archipelago of tradition and futuristic innovation.',
    cuisineDescription: 'Famed for its precision, seasonal ingredients, and artistic presentation.',
    history: 'A rich history of shoguns, samurai, and isolated evolution that created a unique cultural identity.',
    climate: 'Varies from tropical in the south to cool temperate in the north.',
    topIngredients: ['Miso', 'Soy Sauce', 'Dashi', 'Rice Vinegar'],
    recipeCount: 38
  },
  {
    id: 'mx',
    name: 'Mexico',
    slug: 'mexico',
    continent: 'North America',
    flagEmoji: '🇲🇽',
    imageUrl: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&q=80&w=800',
    description: 'A vibrant land of ancient civilizations and colorful traditions.',
    cuisineDescription: 'A bold blend of indigenous and European influences, rich in spice and depth.',
    history: 'Home to the Aztecs and Mayans, Mexico’s culture is a fusion of ancient roots and Spanish colonial influence.',
    climate: 'Varies from tropical to desert.',
    topIngredients: ['Corn Masa', 'Chili Peppers', 'Avocado', 'Cilantro'],
    recipeCount: 52
  },
  {
    id: 'th',
    name: 'Thailand',
    slug: 'thailand',
    continent: 'Asia',
    flagEmoji: '🇹🇭',
    imageUrl: 'https://images.unsplash.com/photo-1528181304800-2f140819ad1c?auto=format&fit=crop&q=80&w=800',
    description: 'The Land of Smiles, home to tropical beaches and ornate temples.',
    cuisineDescription: 'Masterful balance of sweet, sour, salty, and spicy flavors.',
    history: 'Thailand is the only Southeast Asian nation never to have been colonized by a European power.',
    climate: 'Tropical monsoonal; cloudy, rainy, warm, humid.',
    topIngredients: ['Fish Sauce', 'Lemongrass', 'Galangal', 'Coconut Milk'],
    recipeCount: 29
  },
  {
    id: 'fr',
    name: 'France',
    slug: 'france',
    continent: 'Europe',
    flagEmoji: '🇫🇷',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800',
    description: 'The global standard for fine dining and pastry.',
    cuisineDescription: 'Technique-driven, celebrating terroir and high-quality seasonal produce.',
    history: 'France has been a cultural and culinary powerhouse in Europe since the Middle Ages.',
    climate: 'Temperate; generally cool winters and mild summers.',
    topIngredients: ['Butter', 'Shallots', 'Thyme', 'Red Wine'],
    recipeCount: 61
  }
];
export const mockRecipes: Recipe[] = [
  {
    id: 'r1',
    title: 'Authentic Carbonara',
    slug: 'authentic-carbonara',
    countryId: 'it',
    countryName: 'Italy',
    imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&q=80&w=800',
    duration: '25 mins',
    difficulty: 'Easy',
    calories: 650,
    rating: 4.9,
    tags: ['Pasta', 'Classic', 'Lunch'],
    description: 'The real Roman deal using guanciale, pecorino romano, and fresh eggs.',
    ingredients: ['200g Spaghetti', '100g Guanciale', '4 large egg yolks', '50g Pecorino Romano', 'Black pepper'],
    instructions: [
      'Boil pasta in salted water until al dente.',
      'Fry guanciale in a pan until crispy.',
      'Whisk egg yolks and cheese together in a bowl.',
      'Toss pasta with guanciale, remove from heat, and quickly stir in the egg mixture with some pasta water.'
    ],
    servings: 2
  },
  {
    id: 'r2',
    title: 'Salmon Nigiri',
    slug: 'salmon-nigiri',
    countryId: 'jp',
    countryName: 'Japan',
    imageUrl: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&q=80&w=800',
    duration: '45 mins',
    difficulty: 'Hard',
    calories: 320,
    rating: 4.8,
    tags: ['Seafood', 'Sushi', 'Elegant'],
    description: 'Delicate slices of fresh salmon over perfectly seasoned vinegared rice.',
    ingredients: ['200g Sushi grade salmon', '1 cup Sushi rice', '2 tbsp Rice vinegar', '1 tsp Sugar', 'Wasabi'],
    instructions: [
      'Wash and cook sushi rice.',
      'Season rice with vinegar, sugar, and salt mixture.',
      'Slice salmon into thin rectangles.',
      'Form small oval balls of rice and top with wasabi and salmon.'
    ],
    servings: 1
  },
  {
    id: 'r3',
    title: 'Street Style Tacos',
    slug: 'street-style-tacos',
    countryId: 'mx',
    countryName: 'Mexico',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
    duration: '30 mins',
    difficulty: 'Medium',
    calories: 450,
    rating: 4.7,
    tags: ['Street Food', 'Beef', 'Quick'],
    description: 'Succulent carne asada topped with onion, cilantro, and fresh lime.',
    ingredients: ['500g Flank steak', 'Corn tortillas', '1 White onion', 'Fresh cilantro', 'Limes'],
    instructions: [
      'Marinate steak with lime and salt, then grill until charred.',
      'Finely dice onion and cilantro.',
      'Warm tortillas on a flat grill.',
      'Slice beef thinly and assemble tacos.'
    ],
    servings: 4
  }
];
export const mockBlogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Secret to Perfect Pasta',
    slug: 'secret-perfect-pasta',
    excerpt: 'Discover why the water you boil your pasta in matters more than you think.',
    imageUrl: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800',
    author: 'Chef Marco',
    date: 'Oct 12, 2023',
    category: 'Technique'
  },
  {
    id: 'b2',
    title: 'Exploring Tokyo Fish Markets',
    slug: 'tokyo-fish-markets',
    excerpt: 'A 4 AM journey through the world\'s most famous seafood destination.',
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db76?auto=format&fit=crop&q=80&w=800',
    author: 'Elena Rossi',
    date: 'Nov 05, 2023',
    category: 'Travel'
  }
];
export const mockTestimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Johnson',
    role: 'Home Cook',
    content: 'World Food Explorer changed the way I cook for my family. We "travel" every Friday night!',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  }
];
export const mockContinents: Continent[] = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'];