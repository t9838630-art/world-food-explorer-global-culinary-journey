import React from 'react';
import { useParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockCountries, mockRecipes } from '@/data/mockData';
import { CountryCard } from '@/components/cards/CountryCard';
import { RecipeCard } from '@/components/cards/RecipeCard';
import { Parallax } from 'react-parallax';
export function ContinentsPage() {
  const { slug } = useParams();
  const name = slug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'Europe';
  const countries = mockCountries.filter(c => c.continent.toLowerCase() === name.toLowerCase());
  const recipes = mockRecipes.filter(r => countries.some(c => c.id === r.countryId));
  const heroImage = {
    'Europe': 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=1600',
    'Asia': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1600',
    'Africa': 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=1600',
  }[name] || 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&q=80&w=1600';
  return (
    <AppLayout>
      <Parallax bgImage={heroImage} strength={200}>
        <div className="h-[60vh] flex items-center justify-center">
          <div className="bg-black/40 backdrop-blur-sm p-12 rounded-[3rem] text-center text-white border border-white/20">
            <h1 className="text-6xl md:text-8xl font-display font-bold mb-4">{name}</h1>
            <p className="text-xl font-medium tracking-widest uppercase opacity-80">Culinary Macro-Region</p>
          </div>
        </div>
      </Parallax>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-24">
        <section>
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl font-display font-bold">Featured Nations</h2>
            <div className="h-px flex-grow mx-8 bg-border mb-4 hidden md:block" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {countries.map(c => <CountryCard key={c.id} country={c} />)}
          </div>
        </section>
        <section className="bg-muted/30 p-12 rounded-[3rem]">
          <h2 className="text-4xl font-display font-bold mb-12 text-center">Regional Specialties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map(r => <RecipeCard key={r.id} recipe={r} />)}
          </div>
        </section>
        <section className="text-center py-16 space-y-8">
          <h2 className="text-4xl font-display font-bold">Conceptual Food Map</h2>
          <div className="aspect-[21/9] rounded-[3rem] bg-secondary/10 border-4 border-dashed border-secondary/20 flex items-center justify-center p-12">
            <p className="text-2xl text-secondary-foreground/60 italic font-display">
              Mapping traditional trade routes and spice trails of {name}...
            </p>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}