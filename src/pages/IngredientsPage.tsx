import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockIngredients } from '@/data/mockData';
import { Input } from '@/components/ui/input';
import { Search, Info } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { Badge } from '@/components/ui/badge';
export function IngredientsPage() {
  const [search, setSearch] = useState('');
  const filtered = mockIngredients.filter(i => 
    i.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <AppLayout container>
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-display font-bold">The Pantry</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover the essential building blocks of global cuisine.
          </p>
          <div className="max-w-md mx-auto relative pt-4">
            <Search className="absolute left-3 top-[calc(1rem+1.5rem)] -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              placeholder="Search spices, grains, aromatics..." 
              className="pl-10 h-12 rounded-xl"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map(item => (
            <Drawer key={item.id}>
              <DrawerTrigger asChild>
                <Card className="group cursor-pointer hover:shadow-xl transition-all border-none bg-muted/30 overflow-hidden">
                  <div className="aspect-square relative overflow-hidden">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{item.name}</h3>
                  </CardContent>
                </Card>
              </DrawerTrigger>
              <DrawerContent>
                <div className="max-w-2xl mx-auto p-8">
                  <DrawerHeader className="text-center p-0 mb-8">
                    <DrawerTitle className="text-4xl font-display font-bold mb-4">{item.name}</DrawerTitle>
                    <div className="flex justify-center gap-2 flex-wrap">
                      {item.commonIn.map(c => <Badge key={c} variant="outline">{c}</Badge>)}
                    </div>
                  </DrawerHeader>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="font-bold flex items-center gap-2"><Info className="h-4 w-4 text-primary" /> Significance</h4>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                    {item.nutritionalInfo && (
                      <div className="bg-muted/50 p-6 rounded-2xl space-y-4">
                        <h4 className="font-bold">Nutritional Highlights (per 100g)</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div><span className="text-muted-foreground">Calories:</span> {item.nutritionalInfo.calories}</div>
                          <div><span className="text-muted-foreground">Protein:</span> {item.nutritionalInfo.protein}</div>
                          <div><span className="text-muted-foreground">Carbs:</span> {item.nutritionalInfo.carbs}</div>
                          <div><span className="text-muted-foreground">Fat:</span> {item.nutritionalInfo.fat}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </DrawerContent>
            </Drawer>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}