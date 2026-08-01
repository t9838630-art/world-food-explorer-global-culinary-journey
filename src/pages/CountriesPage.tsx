import React, { useState, useMemo } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockCountries } from '@/data/mockData';
import { CountryCard } from '@/components/cards/CountryCard';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
const CONTINENTS = ['All', 'Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'];
export function CountriesPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const filteredCountries = useMemo(() => {
    return mockCountries.filter(country => {
      const matchesSearch = country.name.toLowerCase().includes(search.toLowerCase());
      const matchesTab = activeTab === 'All' || country.continent === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [search, activeTab]);
  return (
    <AppLayout container>
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-display font-bold">World Directory</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our curated directory of culinary cultures from every corner of the planet.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
          <Tabs defaultValue="All" className="w-full md:w-auto overflow-x-auto" onValueChange={setActiveTab}>
            <TabsList className="bg-muted/50 p-1 rounded-xl">
              {CONTINENTS.map(continent => (
                <TabsTrigger key={continent} value={continent} className="rounded-lg px-6">
                  {continent}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search countries..." 
              className="pl-10 h-12 rounded-xl bg-muted/30 border-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        {filteredCountries.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredCountries.map(country => (
              <CountryCard key={country.id} country={country} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-xl text-muted-foreground">No countries found matching your criteria.</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}