import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}
export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="fixed top-20 left-0 w-full bg-background border-b z-50 overflow-hidden shadow-xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <h3 className="text-lg font-display font-bold mb-4">Continents</h3>
                  <ul className="space-y-2">
                    {['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'].map((c) => (
                      <li key={c}>
                        <Link 
                          onClick={onClose}
                          to={`/continents/${c.toLowerCase().replace(' ', '-')}`} 
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {c}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold mb-4">Specialties</h3>
                  <ul className="space-y-2">
                    {[
                      { l: 'Street Food', h: '/street-food' },
                      { l: 'Desserts', h: '/desserts' },
                      { l: 'Drinks', h: '/drinks' },
                      { l: 'Ingredients', h: '/ingredients' },
                      { l: 'Travel Guides', h: '/travel' }
                    ].map((s) => (
                      <li key={s.l}>
                        <Link 
                          onClick={onClose}
                          to={s.h} 
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {s.l}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-2">
                  <div className="bg-primary/5 rounded-[2rem] p-8 border border-primary/10">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-3xl">🇯🇵</span>
                      <h3 className="text-xl font-display font-bold">Featured Hub</h3>
                    </div>
                    <p className="text-muted-foreground text-base mb-6 leading-relaxed">
                      Discover the meticulous art of Japanese cuisine, from high-end Kaiseki to the heartiest street-side Ramen.
                    </p>
                    <Link 
                      onClick={onClose}
                      to="/countries/japan" 
                      className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                    >
                      Explore Japan →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}