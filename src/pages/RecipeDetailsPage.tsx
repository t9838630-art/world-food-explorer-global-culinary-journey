import React from 'react';
import { useParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockRecipes } from '@/data/mockData';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Clock, Users, Flame, Star, ChefHat, ShoppingCart, ListChecks } from 'lucide-react';
import { ComingSoon } from '@/components/shared/ComingSoon';
import { Badge } from '@/components/ui/badge';
export function RecipeDetailsPage() {
  const { slug } = useParams();
  const recipe = mockRecipes.find(r => r.slug === slug);
  if (!recipe) return <ComingSoon title="Recipe Missing" description="We couldn't find this specific dish in our recipe box." />;
  return (
    <AppLayout container>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Header Section */}
        <div className="lg:col-span-12 space-y-6">
          <div className="flex flex-wrap gap-2">
            {recipe.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="px-4 py-1">{tag}</Badge>
            ))}
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">{recipe.title}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">{recipe.description}</p>
        </div>
        {/* Media & Stats */}
        <div className="lg:col-span-8 space-y-8">
          <div className="aspect-video rounded-[3rem] overflow-hidden shadow-2xl">
            <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Clock, label: 'Cook Time', value: recipe.duration },
              { icon: Users, label: 'Servings', value: recipe.servings || 4 },
              { icon: Flame, label: 'Calories', value: `${recipe.calories} kcal` },
              { icon: Star, label: 'Rating', value: `${recipe.rating} / 5.0` },
            ].map((stat, i) => (
              <div key={i} className="bg-muted/40 p-6 rounded-3xl text-center space-y-2 border border-border">
                <stat.icon className="mx-auto h-6 w-6 text-primary" />
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
                <div className="text-lg font-bold">{stat.value}</div>
              </div>
            ))}
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-display font-bold flex items-center gap-3">
              <ListChecks className="h-8 w-8 text-primary" /> Instructions
            </h2>
            <div className="space-y-12">
              {recipe.instructions?.map((step, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20">
                    {i + 1}
                  </div>
                  <div className="space-y-2 pt-2">
                    <p className="text-xl text-foreground leading-relaxed">{step}</p>
                  </div>
                </div>
              )) ?? <p className="text-muted-foreground">Detailed instructions are being translated from the local dialect. Please check back later.</p>}
            </div>
          </div>
        </div>
        {/* Sidebar: Ingredients */}
        <div className="lg:col-span-4">
          <div className="sticky top-32 space-y-8">
            <div className="bg-card border border-border p-8 rounded-[2.5rem] shadow-soft">
              <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-3">
                <ShoppingCart className="h-6 w-6 text-primary" /> Ingredients
              </h2>
              <div className="space-y-6">
                {recipe.ingredients?.map((ing, i) => (
                  <div key={i} className="flex items-center space-x-4 group cursor-pointer">
                    <Checkbox id={`ing-${i}`} className="h-6 w-6 rounded-md border-2 border-primary/30" />
                    <Label 
                      htmlFor={`ing-${i}`} 
                      className="text-lg font-medium leading-none cursor-pointer group-hover:text-primary transition-colors"
                    >
                      {ing}
                    </Label>
                  </div>
                )) ?? <p className="text-muted-foreground italic">Market list coming soon...</p>}
              </div>
              <div className="mt-12 pt-8 border-t">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <ChefHat className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Chef's Pro Tip</div>
                    <div className="text-xs text-muted-foreground">Quality ingredients make the difference.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}