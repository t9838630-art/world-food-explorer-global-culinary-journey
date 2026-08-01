import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockCountries, mockRecipes } from '@/data/mockData';
import { RecipeCard } from '@/components/cards/RecipeCard';
import { motion } from 'framer-motion';
import { MapPin, Thermometer, History, ChefHat } from 'lucide-react';
import { ComingSoon } from '@/components/shared/ComingSoon';
export function CountryDetailsPage() {
  const { slug } = useParams();
  const country = mockCountries.find(c => c.slug === slug);
  if (!country) return <ComingSoon title="Unknown Territory" description="This country hasn't been mapped by our explorers yet." />;
  const countryRecipes = mockRecipes.filter(r => r.countryId === country.id);
  return (
    <AppLayout>
      {/* Hero Header */}
      <div className="relative h-[60vh] min-h-[400px]">
        <img src={country.imageUrl} alt={country.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <span className="text-6xl drop-shadow-lg">{country.flagEmoji}</span>
              <h1 className="text-6xl md:text-8xl font-display font-bold">{country.name}</h1>
              <div className="flex flex-wrap gap-6 text-lg font-medium text-muted-foreground">
                <span className="flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" /> {country.continent}</span>
                {country.climate && <span className="flex items-center gap-2"><Thermometer className="h-5 w-5 text-primary" /> {country.climate}</span>}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            <section className="space-y-6">
              <h2 className="text-4xl font-display font-bold flex items-center gap-3">
                <History className="h-8 w-8 text-primary" /> Cultural Heritage
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed italic">"{country.description}"</p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {country.history || "Centuries of trade, conflict, and artistic expression have shaped the cultural landscape of this nation."}
              </p>
            </section>
            <section className="space-y-6">
              <h2 className="text-4xl font-display font-bold flex items-center gap-3">
                <ChefHat className="h-8 w-8 text-primary" /> Culinary Landscape
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">{country.cuisineDescription}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                {country.topIngredients?.map(ing => (
                  <div key={ing} className="p-4 rounded-2xl bg-muted/50 text-center text-sm font-bold border border-border">
                    {ing}
                  </div>
                ))}
              </div>
            </section>
            <section className="space-y-8 pt-8">
              <div className="flex justify-between items-end">
                <h2 className="text-4xl font-display font-bold">Featured Recipes</h2>
                <Link to="/recipes" className="text-primary font-bold hover:underline">View All</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {countryRecipes.map(recipe => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </section>
          </div>
          {/* Sidebar */}
          <aside className="space-y-12">
            <div className="bg-primary p-8 rounded-[2rem] text-white space-y-6 shadow-xl">
              <h3 className="text-2xl font-display font-bold">Fast Facts</h3>
              <ul className="space-y-4">
                <li className="flex justify-between border-b border-white/20 pb-2">
                  <span className="opacity-70">Capital</span>
                  <span className="font-bold">Coming Soon</span>
                </li>
                <li className="flex justify-between border-b border-white/20 pb-2">
                  <span className="opacity-70">Recipes</span>
                  <span className="font-bold">{country.recipeCount}</span>
                </li>
                <li className="flex justify-between border-b border-white/20 pb-2">
                  <span className="opacity-70">Continent</span>
                  <span className="font-bold">{country.continent}</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </AppLayout>
  );
}