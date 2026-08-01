import React, { useState, useMemo } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockRecipes } from '@/data/mockData';
import { RecipeCard } from '@/components/cards/RecipeCard';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
export function RecipesPage() {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const filteredRecipes = useMemo(() => {
    return mockRecipes.filter(recipe => {
      const matchesSearch = recipe.title.toLowerCase().includes(search.toLowerCase()) || 
                           recipe.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesDifficulty = difficulty === 'All' || recipe.difficulty === difficulty;
      return matchesSearch && matchesDifficulty;
    });
  }, [search, difficulty]);
  return (
    <AppLayout container>
      <div className="space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-2">
            <h1 className="text-5xl font-display font-bold">Global Recipes</h1>
            <p className="text-muted-foreground text-lg">Authentic dishes tested and perfected by local chefs.</p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
             <div className="relative flex-grow md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search recipes or tags..." 
                className="pl-10 h-12 rounded-xl bg-muted/30 border-none"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select onValueChange={setDifficulty}>
              <SelectTrigger className="w-40 h-12 rounded-xl bg-muted/30 border-none">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Levels</SelectItem>
                <SelectItem value="Easy">Beginner</SelectItem>
                <SelectItem value="Medium">Intermediate</SelectItem>
                <SelectItem value="Hard">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-xl text-muted-foreground">No recipes found. Try adjusting your search.</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}