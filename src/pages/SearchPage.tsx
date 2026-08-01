import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockRecipes, mockCountries, mockBlogPosts } from '@/data/mockData';
import { RecipeCard } from '@/components/cards/RecipeCard';
import { CountryCard } from '@/components/cards/CountryCard';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Search as SearchIcon, SearchX } from 'lucide-react';
import * as JsSearch from 'js-search';
export function SearchPage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const searchEngine = useMemo(() => {
    const s = new JsSearch.Search('id');
    s.addIndex('title');
    s.addIndex('name');
    s.addIndex('description');
    s.addIndex('tags');
    s.addIndex('excerpt');
    s.addDocuments([...mockRecipes, ...mockCountries, ...mockBlogPosts]);
    return s;
  }, []);
  const results = searchEngine.search(initialQuery);
  const categorized = useMemo(() => ({
    recipes: results.filter((r: any) => r.title && r.countryId),
    countries: results.filter((r: any) => r.name && r.flagEmoji),
    blog: results.filter((r: any) => r.title && r.author),
  }), [results]);
  return (
    <AppLayout container>
      <div className="space-y-12">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
            <SearchIcon className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold">
            Results for <span className="italic text-primary">"{initialQuery}"</span>
          </h1>
        </div>
        {results.length > 0 ? (
          <Tabs defaultValue="all" className="w-full space-y-12">
            <TabsList className="bg-muted/50 p-1 rounded-xl">
              <TabsTrigger value="all" className="px-8 rounded-lg">All ({results.length})</TabsTrigger>
              <TabsTrigger value="recipes" className="px-8 rounded-lg">Recipes ({categorized.recipes.length})</TabsTrigger>
              <TabsTrigger value="countries" className="px-8 rounded-lg">Countries ({categorized.countries.length})</TabsTrigger>
              <TabsTrigger value="stories" className="px-8 rounded-lg">Stories ({categorized.blog.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="space-y-16">
              {categorized.recipes.length > 0 && (
                <section className="space-y-8">
                  <h2 className="text-2xl font-display font-bold">Authentic Recipes</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categorized.recipes.map((r: any) => <RecipeCard key={r.id} recipe={r} />)}
                  </div>
                </section>
              )}
              {categorized.countries.length > 0 && (
                <section className="space-y-8">
                  <h2 className="text-2xl font-display font-bold">Culinary Cultures</h2>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {categorized.countries.map((c: any) => <CountryCard key={c.id} country={c} />)}
                  </div>
                </section>
              )}
            </TabsContent>
            <TabsContent value="recipes">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {categorized.recipes.map((r: any) => <RecipeCard key={r.id} recipe={r} />)}
              </div>
            </TabsContent>
            <TabsContent value="countries">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {categorized.countries.map((c: any) => <CountryCard key={c.id} country={c} />)}
              </div>
            </TabsContent>
            <TabsContent value="stories">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {categorized.blog.map((b: any) => (
                    <Card key={b.id} className="p-6">
                       <h3 className="text-xl font-bold font-display">{b.title}</h3>
                       <p className="text-muted-foreground mt-2">{b.excerpt}</p>
                    </Card>
                 ))}
              </div>
            </TabsContent>
          </Tabs>
        ) : (
          <div className="py-32 text-center space-y-8">
            <div className="bg-muted/30 h-32 w-32 rounded-full flex items-center justify-center mx-auto">
              <SearchX className="h-16 w-16 text-muted-foreground opacity-30" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-display font-bold">No matches found</h2>
              <p className="text-muted-foreground text-lg">Our scouts couldn't find anything matching your search. Try broadening your terms.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {['Pasta', 'Japan', 'Street Food', 'Vegan'].map(tag => (
                <button key={tag} className="px-6 py-2 rounded-full bg-muted hover:bg-primary hover:text-white transition-all">
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}