import React from 'react';
import { useLocation } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockRecipes } from '@/data/mockData';
import { RecipeCard } from '@/components/cards/RecipeCard';
import { motion } from 'framer-motion';
export function CollectionsPage() {
  const { pathname } = useLocation();
  const config = React.useMemo(() => {
    if (pathname.includes('street-food')) {
      return {
        title: 'Global Street Food',
        description: 'Vibrant, authentic flavors found on the bustling street corners of the world.',
        hero: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1600',
        filter: (r: any) => r.isStreetFood
      };
    }
    if (pathname.includes('desserts')) {
      return {
        title: 'International Desserts',
        description: 'Satisfy your sweet tooth with traditional treats from every continent.',
        hero: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=1600',
        filter: (r: any) => r.isDessert
      };
    }
    return {
      title: 'Traditional Drinks',
      description: 'From ceremonial teas to classic cocktails, explore the world in a glass.',
      hero: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=1600',
      filter: (r: any) => r.isDrink
    };
  }, [pathname]);
  const recipes = mockRecipes.filter(config.filter);
  return (
    <AppLayout>
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img src={config.hero} alt={config.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6"
          >
            {config.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl opacity-90"
          >
            {config.description}
          </motion.p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {recipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed rounded-3xl">
            <p className="text-muted-foreground text-lg">Our culinary scouts are still gathering recipes for this collection.</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}