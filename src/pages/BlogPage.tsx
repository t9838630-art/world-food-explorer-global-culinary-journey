import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockBlogPosts } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock } from 'lucide-react';
export function BlogPage() {
  const [category, setCategory] = useState('All');
  const featured = mockBlogPosts[0];
  const posts = mockBlogPosts.filter(p => category === 'All' || p.category === category);
  return (
    <AppLayout container>
      <div className="space-y-16">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-display font-bold">Culinary Stories</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Insights, techniques, and tales from our global kitchen.</p>
        </div>
        {/* Featured Post */}
        {featured && (
          <Link to={`/blog/${featured.slug}`} className="block group">
            <Card className="overflow-hidden border-none shadow-2xl bg-muted/30">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-3/5 aspect-video lg:aspect-auto relative overflow-hidden">
                  <img src={featured.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" />
                </div>
                <CardContent className="lg:w-2/5 p-8 md:p-12 flex flex-col justify-center space-y-6">
                  <span className="text-primary font-bold tracking-widest uppercase text-xs">{featured.category}</span>
                  <h2 className="text-4xl font-display font-bold leading-tight group-hover:text-primary transition-colors">{featured.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed line-clamp-3">{featured.excerpt}</p>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground pt-4 border-t">
                    <span className="flex items-center gap-2"><User className="h-4 w-4" /> {featured.author}</span>
                    <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> {featured.readTime}</span>
                  </div>
                </CardContent>
              </div>
            </Card>
          </Link>
        )}
        <div className="space-y-10">
          <Tabs defaultValue="All" onValueChange={setCategory} className="w-full">
            <TabsList className="bg-muted/50 p-1 rounded-xl">
              {['All', 'Technique', 'Travel', 'Culture'].map(cat => (
                <TabsTrigger key={cat} value={cat} className="px-8 rounded-lg">{cat}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map(post => (
              <Link key={post.id} to={`/blog/${post.slug}`} className="group">
                <Card className="h-full border-none shadow-soft hover:shadow-xl transition-all overflow-hidden flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={post.imageUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="" />
                  </div>
                  <CardContent className="p-6 flex-grow space-y-4">
                    <div className="flex justify-between items-center text-xs font-bold text-primary tracking-widest uppercase">
                      {post.category}
                      <span className="text-muted-foreground font-normal lowercase">{post.readTime}</span>
                    </div>
                    <h3 className="text-2xl font-display font-bold line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-muted-foreground line-clamp-2">{post.excerpt}</p>
                    <div className="pt-4 border-t flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" /> {post.date}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}