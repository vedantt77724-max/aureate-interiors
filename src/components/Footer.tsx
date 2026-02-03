
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Footer() {
  const logo = PlaceHolderImages.find(img => img.id === 'brand-logo');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentYear = mounted ? new Date().getFullYear().toString() : '';
  const instagramLink = "https://www.instagram.com/aureatedesignsbyprerna?igsh=enFqZzBiYzJycDYy&utm_source=qr";

  return (
    <footer className="bg-secondary border-t border-primary/20 mt-20">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          {/* Brand Column */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              {logo && (
                <div className="relative w-10 h-10 overflow-hidden rounded-full border border-primary/30">
                  <Image 
                    src={logo.imageUrl} 
                    alt="Aureate Logo" 
                    fill 
                    className="object-cover"
                    data-ai-hint={logo.imageHint}
                  />
                </div>
              )}
              <span className="font-headline text-2xl font-bold text-primary tracking-widest uppercase">AUREATE</span>
            </Link>
            <p className="text-muted-foreground text-[10px] leading-relaxed mb-8 max-w-xs uppercase tracking-widest opacity-70">
              We design to inspire. Crafting timeless interiors that reflect your unique story with modern elegance and functional luxury.
            </p>
            <div className="flex space-x-6">
              <Link 
                href={instagramLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-primary hover:text-white transition-all transform hover:scale-110" 
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-primary/60 hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-primary/60 hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
              </Link>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="font-headline font-semibold text-lg text-primary mb-8 uppercase tracking-widest">Explore</h3>
            <ul className="space-y-4 text-[11px] uppercase tracking-[0.2em]">
              <li><Link href="/projects" className="text-muted-foreground hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">Expertise</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">The Studio</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Consultation</Link></li>
            </ul>
          </div>

          {/* Studio Column */}
          <div>
            <h3 className="font-headline font-semibold text-lg text-primary mb-8 uppercase tracking-widest">Studio</h3>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start space-x-4 text-muted-foreground leading-relaxed">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span className="text-xs uppercase tracking-wider leading-relaxed">
                  Fiona co operative housing society,<br />
                  Forest Ave, Anu Nagar,<br />
                  Hiranandani Estate, Thane West,<br />
                  Thane, Maharashtra 400607
                </span>
              </li>
              <li className="flex flex-col space-y-2 text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <Phone className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-xs uppercase tracking-wider font-semibold">8097102555</span>
                </div>
                <div className="flex items-center space-x-4 pl-9">
                  <span className="text-xs uppercase tracking-wider font-semibold">9137250026</span>
                </div>
              </li>
              <li className="flex flex-col space-y-2 text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <Mail className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-xs uppercase tracking-wider">services.aureate@gmail.com</span>
                </div>
                <div className="flex items-center space-x-4 pl-9">
                  <span className="text-xs uppercase tracking-wider">aureate.team@gmail.com</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="font-headline font-semibold text-lg text-primary mb-8 uppercase tracking-widest">Newsletter</h3>
            <p className="text-muted-foreground text-[10px] mb-6 uppercase tracking-widest">Receive exclusive design inspiration and studio insights.</p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-background border border-primary/20 rounded-none px-4 py-3 text-xs w-full focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50 text-white uppercase tracking-widest"
              />
              <button type="submit" className="bg-primary text-primary-foreground px-6 py-3 rounded-none text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-primary/90 transition-colors shadow-lg">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-primary/10 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.3em] text-muted-foreground/60">
          <p>© {currentYear} Aureate Interiors. We Design To Inspire.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
