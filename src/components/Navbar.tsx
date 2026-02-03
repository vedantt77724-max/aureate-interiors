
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
          {/* Brand Logo and Name with significant margin to the right to prevent overlap with nav links */}
          <div className="flex-shrink-0 lg:mr-40"> 
            <Link href="/" className="flex items-center gap-5 group">
              {logo && (
                <div className="relative w-14 h-14 overflow-hidden rounded-full border border-primary/30 group-hover:border-primary transition-all duration-300 shadow-lg">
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
                <span className="font-headline text-2xl md:text-3xl font-bold text-primary tracking-[0.2em] uppercase">Aureate</span>
                <span className="text-[10px] font-body tracking-[0.5em] text-foreground mt-1 uppercase opacity-70">Interiors</span>
              </div>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12 lg:gap-16 flex-1 justify-end">
            <div className="flex items-center space-x-10 lg:space-x-14">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[11px] uppercase tracking-[0.25em] font-semibold text-foreground/70 hover:text-primary transition-all hover:scale-105 whitespace-nowrap"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-8 pl-8 border-l border-primary/10">
              <Link 
                href={instagramLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/70 transition-all hover:scale-110"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-6 w-6" />
              </Link>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-10 h-12 uppercase text-[10px] tracking-[0.3em] font-bold shadow-gold">
                <Link href="/contact">Inquire</Link>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-primary focus:outline-none"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-primary/20 px-6 pt-4 pb-12 space-y-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block py-4 text-sm font-semibold uppercase tracking-[0.3em] text-foreground border-b border-primary/5 hover:text-primary transition-all"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-6 space-y-6">
            <Link 
              href={instagramLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm uppercase tracking-widest text-primary font-bold"
            >
              <Instagram className="h-5 w-5" /> Instagram
            </Link>
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-none h-16 uppercase tracking-widest font-bold text-xs">
              <Link href="/contact">Book Consultation</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
