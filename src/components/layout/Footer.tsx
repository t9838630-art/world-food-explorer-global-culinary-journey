import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
export function Footer() {
  return (
    <footer className="bg-muted mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-display font-bold text-gradient">
              World Food Explorer
            </Link>
            <p className="text-muted-foreground max-w-xs">
              Embark on a global culinary journey. Discover authentic recipes and the stories behind the world's most beloved dishes.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/countries" className="text-muted-foreground hover:text-primary transition-colors">Countries</Link></li>
              <li><Link to="/recipes" className="text-muted-foreground hover:text-primary transition-colors">Recipes</Link></li>
              <li><Link to="/continents" className="text-muted-foreground hover:text-primary transition-colors">Continents</Link></li>
              <li><Link to="/blog" className="text-muted-foreground hover:text-primary transition-colors">Culinary Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Resources</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-muted-foreground mb-4">Get fresh recipes and travel guides in your inbox.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input placeholder="Email address" className="bg-background" />
              <Button size="icon" className="shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-muted-foreground/10 text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} World Food Explorer. Made for food lovers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}