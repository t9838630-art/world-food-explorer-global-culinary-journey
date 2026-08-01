import React from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { motion } from 'framer-motion';
import { Compass, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function NotFoundPage() {
  return (
    <AppLayout container contentClassName="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12 max-w-2xl"
      >
        <div className="relative inline-block">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-8 opacity-10"
          >
            <Compass className="w-full h-full text-primary" />
          </motion.div>
          <h1 className="text-[10rem] font-display font-bold leading-none text-primary/20 select-none">404</h1>
        </div>
        <div className="space-y-6">
          <h2 className="text-5xl font-display font-bold">Lost at Sea?</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            It seems you've wandered into uncharted waters. Our explorers haven't mapped this specific recipe or destination yet.
          </p>
        </div>
        <div className="pt-8">
          <Button asChild size="lg" className="h-16 px-10 text-lg font-bold rounded-2xl shadow-xl shadow-primary/20">
            <Link to="/">
              Return to Safe Harbor <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
        <div className="pt-12 text-muted-foreground italic">
          Try searching for something familiar like "Pasta" or "Japan".
        </div>
      </motion.div>
    </AppLayout>
  );
}