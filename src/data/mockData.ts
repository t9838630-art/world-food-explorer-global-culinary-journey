import { Country, Recipe, BlogPost, Testimonial, Continent, Ingredient, TravelGuide } from '@/types/data';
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
    history: 'From the Roman Empire to the Renaissance, Italy has shaped Western civilization.',
    climate: 'Mediterranean',
    topIngredients: ['Olive Oil', 'Tomatoes', 'Parmesan', 'Basil'],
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
    cuisineDescription: 'A bold blend of indigenous and European influences.',
    recipeCount: 52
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
    tags: ['Pasta', 'Classic'],
    description: 'The real Roman deal using guanciale and pecorino.',
    ingredients: ['Spaghetti', 'Guanciale', 'Eggs', 'Pecorino'],
    instructions: ['Boil pasta', 'Fry guanciale', 'Mix eggs', 'Toss together'],
    servings: 2
  },
  {
    id: 'sf1',
    title: 'Banh Mi Thit',
    slug: 'banh-mi-thit',
    countryId: 'vn',
    countryName: 'Vietnam',
    imageUrl: 'https://images.unsplash.com/photo-1600454021970-351eff4a6554?auto=format&fit=crop&q=80&w=800',
    duration: '15 mins',
    difficulty: 'Easy',
    calories: 450,
    rating: 4.8,
    tags: ['Street Food', 'Sandwich'],
    description: 'The ultimate Vietnamese street sandwich.',
    isStreetFood: true,
    ingredients: ['Baguette', 'Pork belly', 'Paté', 'Pickled carrots', 'Cilantro']
  },
  {
    id: 'd1',
    title: 'Matcha Tiramisu',
    slug: 'matcha-tiramisu',
    countryId: 'jp',
    countryName: 'Japan',
    imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800',
    duration: '40 mins',
    difficulty: 'Medium',
    calories: 520,
    rating: 4.7,
    tags: ['Dessert', 'Fusion'],
    description: 'A Japanese twist on the classic Italian dessert.',
    isDessert: true
  },
  {
    id: 'dr1',
    title: 'Classic Margarita',
    slug: 'classic-margarita',
    countryId: 'mx',
    countryName: 'Mexico',
    imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800',
    duration: '10 mins',
    difficulty: 'Easy',
    calories: 180,
    rating: 4.9,
    tags: ['Drink', 'Cocktail'],
    description: 'Refreshing lime and tequila perfection.',
    isDrink: true
  }
];
export const mockIngredients: Ingredient[] = [
  {
    id: 'i1',
    name: 'Gochugaru',
    imageUrl: 'https://images.unsplash.com/photo-1599310860529-6793d5c9576c?auto=format&fit=crop&q=80&w=400',
    description: 'Coarsely ground Korean chili powder with a smoky, sweet-heat profile.',
    commonIn: ['South Korea'],
    nutritionalInfo: { calories: '30 kcal', protein: '1g', carbs: '6g', fat: '0.5g' }
  },
  {
    id: 'i2',
    name: 'Saffron',
    imageUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=400',
    description: 'The world\'s most expensive spice, harvested from the Crocus sativus flower.',
    commonIn: ['Iran', 'Spain', 'India']
  }
];
export const mockBlogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Art of Sourdough',
    slug: 'art-of-sourdough',
    excerpt: 'Mastering the ancient craft of wild yeast fermentation.',
    content: 'Sourdough baking is a journey into the heart of fermentation...',
    imageUrl: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=800',
    author: 'Chef Julien',
    date: 'Dec 15, 2023',
    category: 'Technique',
    readTime: '8 min read'
  }
];
export const mockTravelGuides: TravelGuide[] = [
  {
    id: 'tg1',
    title: 'Tsukiji Outer Market Guide',
    slug: 'tsukiji-market-guide',
    country: 'Japan',
    category: 'Market',
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c170db76?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Where to find the freshest sushi and rarest kitchen tools in Tokyo.'
  }
];
export const mockTestimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Johnson',
    role: 'Home Cook',
    content: 'World Food Explorer changed the way I cook for my family.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  }
];
export const mockContinents: Continent[] = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'];