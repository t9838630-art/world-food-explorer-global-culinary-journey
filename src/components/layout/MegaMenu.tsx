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
                        <Link to={`/continents/${c.toLowerCase().replace(' ', '-')}`} className="text-muted-foreground hover:text-primary transition-colors">
                          {c}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold mb-4">Specialties</h3>
                  <ul className="space-y-2">
                    {['Street Food', 'Desserts', 'Drinks', 'Vegan', 'Seafood'].map((s) => (
                      <li key={s}>
                        <Link to={`/${s.toLowerCase().replace(' ', '-')}`} className="text-muted-foreground hover:text-primary transition-colors">
                          {s}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-2">
                  <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                    <h3 className="text-lg font-display font-bold mb-2">Featured Country</h3>
                    <p className="text-muted-foreground text-sm mb-4">Discover the rich culinary history of Japan this month.</p>
                    <Link to="/countries/japan" className="inline-flex items-center text-primary font-medium hover:underline">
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