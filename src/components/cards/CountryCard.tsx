import React from 'react';
import { Link } from 'react-router-dom';
import { Country } from '@/types/data';
import { motion } from 'framer-motion';
interface CountryCardProps {
  country: Country;
}
export function CountryCard({ country }: CountryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/countries/${country.slug}`} className="group block">
        <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-soft group-hover:shadow-xl transition-all">
          <img 
            src={country.imageUrl} 
            alt={country.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="text-3xl mb-2 drop-shadow-md">{country.flagEmoji}</div>
            <h4 className="text-2xl font-display font-bold leading-tight mb-1">{country.name}</h4>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {country.recipeCount} Authentic Recipes
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}