import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockBlogPosts } from '@/data/mockData';
import { ComingSoon } from '@/components/shared/ComingSoon';
import { Calendar, User, Clock, Share2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import useEmblaCarousel from 'embla-carousel-react';
export function BlogArticlePage() {
  const { slug } = useParams();
  const post = mockBlogPosts.find(p => p.slug === slug);
  const [emblaRef] = useEmblaCarousel({ align: 'start', loop: true });
  if (!post) return <ComingSoon title="Story Not Found" />;
  const related = mockBlogPosts.filter(p => p.id !== post.id);
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
        <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12 group">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to Stories
        </Link>
        <article className="space-y-12">
          <header className="space-y-8 text-center">
            <Badge variant="secondary" className="px-6 py-1 rounded-full">{post.category}</Badge>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">{post.title}</h1>
            <div className="flex items-center justify-center gap-8 text-muted-foreground">
              <div className="flex items-center gap-2"><User className="h-4 w-4" /> {post.author}</div>
              <div className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {post.date}</div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4" /> {post.readTime}</div>
            </div>
          </header>
          <div className="aspect-video rounded-[3rem] overflow-hidden shadow-2xl">
            <img src={post.imageUrl} className="w-full h-full object-cover" alt="" />
          </div>
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
            <p className="text-2xl font-display italic text-muted-foreground leading-relaxed text-center py-8">
              "{post.excerpt}"
            </p>
            <div className="text-xl leading-relaxed space-y-6">
              {post.content.split('\n').map((para, i) => <p key={i}>{para}</p>)}
              <p>Authenticity is at the core of everything we do. Exploring the nuances of global cuisines requires a deep respect for tradition while embracing the evolution of flavor. In this exploration, we discovered that ingredients are more than just items on a list—they are cultural artifacts carrying centuries of history.</p>
              <p>As we delve deeper into the techniques that define these dishes, we realize that the true secret often lies in the patience and passion of the cook. Whether it's the meticulous folding of a dumpling or the slow simmer of a traditional stew, time is often the most critical ingredient.</p>
            </div>
          </div>
          <footer className="pt-16 border-t border-muted-foreground/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center font-display font-bold text-2xl text-primary">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-lg">{post.author}</div>
                  <div className="text-muted-foreground">Culinary Explorer & Storyteller</div>
                </div>
              </div>
              <Button variant="outline" className="rounded-full gap-2 px-8">
                <Share2 className="h-4 w-4" /> Share this Story
              </Button>
            </div>
          </footer>
        </article>
      </div>
      {related.length > 0 && (
        <div className="bg-muted/30 py-24 mt-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-display font-bold mb-12">Keep Exploring</h2>
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-8">
                {related.map(p => (
                  <Link key={p.id} to={`/blog/${p.slug}`} className="flex-[0_0_100%] md:flex-[0_0_45%] lg:flex-[0_0_30%] min-w-0 group">
                    <div className="aspect-video rounded-3xl overflow-hidden mb-4">
                      <img src={p.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                    </div>
                    <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{p.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}