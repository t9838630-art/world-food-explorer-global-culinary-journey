import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { Globe, Heart, Users, Map } from 'lucide-react';
const stats = [
  { icon: Globe, value: 195, label: 'Countries Mapped' },
  { icon: Heart, value: 2500, label: 'Authentic Recipes' },
  { icon: Users, value: 50, label: 'Expert Chefs' },
  { icon: Map, value: 120, label: 'Food Guides' },
];
export function AboutPage() {
  return (
    <AppLayout container>
      <div className="space-y-32">
        <section className="text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block p-4 rounded-3xl bg-primary/10 text-primary font-bold tracking-widest uppercase text-xs"
          >
            Our Mission
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight">Preserving Global <span className="text-primary italic">Flavor</span></h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            World Food Explorer was born from a simple belief: the best way to understand a culture is to sit at its table. We're building the world's most comprehensive archive of authentic culinary tradition.
          </p>
        </section>
        <section className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-muted/30 p-12 rounded-[3rem] text-center space-y-4 border border-border/50">
              <stat.icon className="h-8 w-8 text-primary mx-auto" />
              <div className="text-4xl md:text-5xl font-display font-bold">
                <CountUp end={stat.value} duration={3} enableScrollSpy />
                {stat.value >= 1000 ? '+' : ''}
              </div>
              <div className="text-muted-foreground font-medium tracking-wide uppercase text-xs">{stat.label}</div>
            </div>
          ))}
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="rounded-[4rem] overflow-hidden aspect-square shadow-2xl">
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="" />
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold">The Journey</h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>In 2018, our founder began a solo journey through Southeast Asia with nothing but a notebook and a camera. What started as a personal blog about street food stalls quickly evolved into a global community of food historians, chefs, and home cooks.</p>
              <p>Today, World Food Explorer serves millions of users who are hungry for more than just recipes—they're hungry for connection. We verify every dish with local residents to ensure the traditions are respected and preserved for the next generation of explorers.</p>
            </div>
            <div className="pt-8 grid grid-cols-2 gap-8">
               <div>
                  <h4 className="font-bold text-xl mb-2">Authenticity First</h4>
                  <p className="text-muted-foreground">Every recipe is vetted by native cooks and local culinary experts.</p>
               </div>
               <div>
                  <h4 className="font-bold text-xl mb-2">Inclusive Table</h4>
                  <p className="text-muted-foreground">We celebrate cuisines from the most famous cities to the smallest villages.</p>
               </div>
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}