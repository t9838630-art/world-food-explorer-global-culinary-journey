import React from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { motion } from 'framer-motion';
interface ComingSoonProps {
  title: string;
  description?: string;
}
export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <AppLayout container contentClassName="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8 max-w-2xl"
      >
        <div className="relative">
          <h1 className="text-6xl md:text-8xl font-display font-bold text-gradient opacity-10 absolute inset-0 -z-10 select-none">
            {title}
          </h1>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground">
            {title}
          </h1>
        </div>
        <p className="text-xl text-muted-foreground leading-relaxed">
          {description ?? "Our culinary explorers are currently mapping this section of the world. We're gathering authentic recipes and untold stories to bring to your table soon!"}
        </p>
        <div className="pt-8">
          <Link 
            to="/" 
            className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20"
          >
            Return to Exploration
          </Link>
        </div>
      </motion.div>
    </AppLayout>
  );
}