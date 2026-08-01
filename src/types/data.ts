export type Continent = 'Africa' | 'Asia' | 'Europe' | 'North America' | 'South America' | 'Oceania' | 'Antarctica';
export interface Country {
  id: string;
  name: string;
  slug: string;
  continent: Continent;
  flagEmoji: string;
  imageUrl: string;
  description: string;
  cuisineDescription: string;
  history?: string;
  climate?: string;
  topIngredients?: string[];
  recipeCount: number;
}
export interface Recipe {
  id: string;
  title: string;
  slug: string;
  countryId: string;
  countryName: string;
  imageUrl: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  calories: number;
  rating: number;
  tags: string[];
  description: string;
  ingredients?: string[];
  instructions?: string[];
  servings?: number;
  isStreetFood?: boolean;
  isDessert?: boolean;
  isDrink?: boolean;
}
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  author: string;
  authorAvatar?: string;
  date: string;
  category: string;
  readTime: string;
}
export interface Ingredient {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
  commonIn: string[];
  nutritionalInfo?: {
    calories: string;
    protein: string;
    carbs: string;
    fat: string;
  };
}
export interface TravelGuide {
  id: string;
  title: string;
  slug: string;
  country: string;
  imageUrl: string;
  excerpt: string;
  category: 'Market' | 'Festival' | 'Restaurant' | 'Tradition';
}
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatarUrl: string;
}
export interface NavigationLink {
  label: string;
  href: string;
  description?: string;
  icon?: string;
}