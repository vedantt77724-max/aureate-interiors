
import Link from 'next/link';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-primary/20 mt-20">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="font-headline text-3xl font-bold text-primary mb-6 block tracking-widest">
              AUREATE
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-xs">
              We design to inspire. Crafting timeless interiors that reflect your unique story with modern elegance and functional luxury.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-primary/60 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-primary/60 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-primary/60 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-headline font-semibold text-xl text-primary mb-8 uppercase tracking-widest">Explore</h3>
            <ul className="space-y-4 text-xs uppercase tracking-widest">
              <li><Link href="/projects" className="text-muted-foreground hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">Expertise</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">The Studio</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Consultation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-semibold text-xl text-primary mb-8 uppercase tracking-widest">Studio</h3>
            <ul className="space-y-6 text-sm">
              <li className="flex items-start space-x-4 text-muted-foreground leading-relaxed">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>123 Design Avenue, Suite 456<br />Los Angeles, CA 90210</span>
              </li>
              <li className="flex items-center space-x-4 text-muted-foreground">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-4 text-muted-foreground">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>concierge@aureate.design</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline font-semibold text-xl text-primary mb-8 uppercase tracking-widest">Newsletter</h3>
            <p className="text-muted-foreground text-sm mb-6">Receive exclusive design inspiration and studio insights.</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-background border border-primary/20 rounded-none px-4 py-3 text-sm w-full focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50"
              />
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-none text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-primary/10 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          <p>© {new Date().getFullYear()} Aureate Interiors. We Design To Inspire.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
