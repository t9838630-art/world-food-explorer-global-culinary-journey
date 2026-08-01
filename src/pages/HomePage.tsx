import React from 'react';
import { motion } from 'framer-motion';
import { Search, Globe, Utensils, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { mockCountries, mockRecipes } from '@/data/mockData';
import { Link } from 'react-router-dom';
import { CountryCard } from '@/components/cards/CountryCard';
import { RecipeCard } from '@/components/cards/RecipeCard';
import { cn } from '@/lib/utils';
export function HomePage() {
  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2000"
            alt="Global Food"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl space-y-8"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight">
              A Global <span className="text-primary italic">Culinary</span> Journey Awaits
            </h1>
            <p className="text-xl text-white/90 font-sans max-w-xl">
              Discover authentic recipes, traditional techniques, and the rich stories behind every bite from across the globe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search countries, dishes, or ingredients..."
                  className="pl-12 py-6 h-14 bg-white/10 backdrop-blur-md border-white/20 text-white placeholder:text-white/60 focus:bg-white/20 transition-all text-lg"
                />
              </div>
              <Button className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-xl hover:scale-105 active:scale-95 transition-all">
                Explore Now
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Featured Categories Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Countries', count: '190+', icon: Globe, color: 'bg-primary/10 text-primary', link: '/countries' },
            { title: 'Recipes', count: '2500+', icon: Utensils, color: 'bg-secondary/10 text-secondary', link: '/recipes' },
            { title: 'Hidden Gems', count: '500+', icon: MapPin, color: 'bg-accent/10 text-accent', link: '/street-food' },
          ].map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Link to={cat.link}>
                <Card className="group hover:shadow-2xl transition-all border-none bg-muted/30">
                  <CardContent className="p-10 flex flex-col items-center text-center space-y-4">
                    <div className={cn("p-6 rounded-2xl transition-transform group-hover:scale-110", cat.color)}>
                      <cat.icon className="h-10 w-10" />
                    </div>
                    <h3 className="text-2xl font-display font-bold">{cat.title}</h3>
                    <p className="text-muted-foreground">{cat.count} authentic experiences to explore</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      {/* Featured Countries */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-display font-bold">Discover Cultures</h2>
              <p className="text-muted-foreground text-lg">Taste the tradition of every continent.</p>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex group">
              <Link to="/countries">
                View all countries <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockCountries.slice(0, 4).map((country) => (
              <CountryCard key={country.id} country={country} />
            ))}
          </div>
        </div>
      </section>
      {/* Latest Recipes Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold">Trending Dishes</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Hand-picked authentic recipes from our global community of chefs and home cooks.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
      {/* Newsletter Signup */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-[3rem] p-12 md:p-24 relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 p-8 opacity-20 hidden lg:block">
            <Globe className="h-64 w-64 text-white rotate-12" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">Join Our Global Kitchen</h2>
            <p className="text-white/80 text-xl">Get the best traditional recipes and travel inspiration delivered to your inbox every Sunday.</p>
            <form className="flex flex-col sm:flex-row gap-4 bg-white/10 p-2 rounded-2xl backdrop-blur-md" onSubmit={e => e.preventDefault()}>
              <Input placeholder="Your email address" className="bg-transparent border-none text-white placeholder:text-white/60 focus-visible:ring-0 text-lg h-12" />
              <Button className="bg-white text-primary hover:bg-white/90 h-12 px-10 text-lg font-bold rounded-xl">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}