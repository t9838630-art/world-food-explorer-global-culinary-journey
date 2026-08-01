import React from 'react';
import { Link } from 'react-router-dom';
import { Recipe } from '@/types/data';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Clock, Flame, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
interface RecipeCardProps {
  recipe: Recipe;
}
export function RecipeCard({ recipe }: RecipeCardProps) {
  const difficultyColor = {
    Easy: 'text-green-500 bg-green-500/10',
    Medium: 'text-orange-500 bg-orange-500/10',
    Hard: 'text-red-500 bg-red-500/10',
  };
  return (
    <Card className="overflow-hidden group border-none shadow-soft hover:shadow-xl transition-all bg-card">
      <Link to={`/recipes/${recipe.slug}`} className="block">
        <div className="relative aspect-video overflow-hidden">
          <img 
            src={recipe.imageUrl} 
            alt={recipe.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
          />
          <div className="absolute top-4 right-4 z-10">
            <Button 
              variant="secondary" 
              size="icon" 
              className="rounded-full bg-white/90 backdrop-blur hover:bg-primary hover:text-white transition-colors h-8 w-8"
              onClick={(e) => {
                e.preventDefault();
                // Add to favorites logic here
              }}
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur shadow-sm px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 text-foreground">
            <Star className="h-3 w-3 text-secondary fill-secondary" /> {recipe.rating}
          </div>
        </div>
        <CardContent className="p-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            <span className={cn("text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold", difficultyColor[recipe.difficulty])}>
              {recipe.difficulty}
            </span>
            {recipe.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold bg-muted text-muted-foreground">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors line-clamp-1">{recipe.title}</h3>
          <div className="flex justify-between items-center text-sm text-muted-foreground pt-3 border-t">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> 
              {recipe.duration}
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5" />
              {recipe.calories} kcal
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}