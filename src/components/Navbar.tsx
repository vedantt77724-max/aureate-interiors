
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const logo = PlaceHolderImages.find(img => img.id === 'brand-logo');
  const instagramLink = "https://www.instagram.com/aureatedesignsbyprerna?igsh=enFqZzBiYzJycDYy&utm_source=qr";

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-primary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex-shrink-0 md:mr-32">
            <Link href="/" className="flex items-center gap-4 group">
              {logo && (
                <div className="relative w-12 h-12 overflow-hidden rounded-full border border-primary/30 group-hover:border-primary transition-colors">
                  <Image 
                    src={logo.imageUrl} 
                    alt="Aureate Logo" 
                    fill 
                    className="object-cover"
                    data-ai-hint={logo.imageHint}
                  />
                </div>
              )}
              <div className="flex flex-col leading-none">
                <span className="font-headline text-2xl font-bold text-primary tracking-widest uppercase">Aureate</span>
                <span className="text-[9px] font-body tracking-[0.4em] text-foreground mt-1 uppercase opacity-80">Interiors</span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center gap-10 lg:gap-14 flex-1 justify-end">
            <div className="flex items-center space-x-8 lg:space-x-12">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[10px] uppercase tracking-[0.2em] font-medium text-foreground/70 hover:text-primary transition-colors whitespace-nowrap"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-6">
              <Link 
                href={instagramLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 h-12 uppercase text-[10px] tracking-[0.2em] font-bold">
                <Link href="/contact">Inquire</Link>
              </Button>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-primary focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-primary/20 px-4 pt-2 pb-8 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-xs font-medium uppercase tracking-[0.2em] text-foreground hover:text-primary transition-all"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 space-y-4">
            <Link 
              href={instagramLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 text-xs uppercase tracking-widest text-primary font-bold"
            >
              <Instagram className="h-4 w-4" /> Instagram
            </Link>
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-none h-14 uppercase tracking-widest font-bold">
              <Link href="/contact">Inquire Now</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
