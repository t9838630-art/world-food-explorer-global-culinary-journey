import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockTravelGuides } from '@/data/mockData';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
function GuideCard({ guide, index }: { guide: any, index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Card className="overflow-hidden border-none shadow-soft flex flex-col md:flex-row h-full">
        <div className="md:w-1/2 relative aspect-video md:aspect-auto">
          <img src={guide.imageUrl} alt={guide.title} className="w-full h-full object-cover" />
        </div>
        <CardContent className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center space-y-6">
          <div className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs">
            <MapPin className="h-4 w-4" /> {guide.country} • {guide.category}
          </div>
          <h3 className="text-3xl font-display font-bold leading-tight">{guide.title}</h3>
          <p className="text-lg text-muted-foreground leading-relaxed">{guide.excerpt}</p>
          <Button variant="outline" className="w-fit rounded-full px-8 py-6 text-lg border-2 hover:bg-primary hover:text-white transition-all">
            Read Guide <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
export function TravelPage() {
  return (
    <AppLayout container>
      <div className="space-y-16">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-none">Travel &<br/><span className="text-primary italic">Taste</span></h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Curated guides for the culinary traveler. From the world's most chaotic night markets to serene ancient tea ceremonies.
          </p>
        </div>
        <div className="space-y-12">
          {mockTravelGuides.map((guide, i) => (
            <GuideCard key={guide.id} guide={guide} index={i} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}