
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-main');
  const featuredProjects = PlaceHolderImages.filter(img => img.id.startsWith('project-')).slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {heroImg && (
            <Image
              src={heroImg.imageUrl}
              alt={heroImg.description}
              fill
              className="object-cover brightness-[0.6]"
              priority
              data-ai-hint={heroImg.imageHint}
            />
          )}
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Spaces That <span className="text-primary italic">Inspire</span> Your Story
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-xl leading-relaxed">
              Experience the perfect blend of luxury and functionality. Aureate Interiors brings sophisticated dark-themed design to your most cherished spaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 text-lg">
                <Link href="/projects">View Portfolio</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10 rounded-full px-8 text-lg">
                <Link href="/contact">Free Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-accent border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-headline font-bold text-primary mb-2">150+</p>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">Projects Done</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-headline font-bold text-primary mb-2">12</p>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">Design Awards</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-headline font-bold text-primary mb-2">15</p>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-headline font-bold text-primary mb-2">98%</p>
              <p className="text-sm uppercase tracking-wider text-muted-foreground">Happy Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-secondary font-semibold uppercase tracking-[0.2em] text-xs mb-4 block">Portfolio</span>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Featured Masterpieces</h2>
            </div>
            <Button asChild variant="link" className="text-primary text-lg group p-0">
              <Link href="/projects" className="flex items-center">
                Explore All Projects <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <div key={project.id} className="group cursor-pointer">
                <div className="relative h-[450px] overflow-hidden rounded-2xl mb-6 shadow-xl border border-primary/10">
                  <Image
                    src={project.imageUrl}
                    alt={project.description}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    data-ai-hint={project.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                    <p className="text-white text-lg font-medium">{project.description}</p>
                  </div>
                </div>
                <h3 className="text-xl font-headline font-semibold mb-2">{project.description.split(' ').slice(0, 3).join(' ')}</h3>
                <p className="text-muted-foreground text-sm uppercase tracking-widest">Residential Design</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-primary/20">
              <Image 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200" 
                alt="Our Process" 
                fill 
                className="object-cover"
                data-ai-hint="luxury house"
              />
            </div>
            <div>
              <span className="text-primary font-semibold uppercase tracking-[0.2em] text-xs mb-4 block">Our Approach</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Crafting Excellence in Every Corner</h2>
              <p className="text-lg text-secondary-foreground/80 mb-10 leading-relaxed">
                We believe that interior design is not just about aesthetics—it's about creating an environment that enhances your daily life. Our meticulous process ensures every detail is purposeful.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="bg-primary/20 p-4 rounded-xl h-fit">
                    <Star className="text-primary h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Bespoke Solutions</h4>
                    <p className="text-secondary-foreground/70">Tailored designs that perfectly align with your lifestyle and preferences.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-primary/20 p-4 rounded-xl h-fit">
                    <Star className="text-primary h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Sustainable Luxury</h4>
                    <p className="text-secondary-foreground/70">Premium materials sourced responsibly for a timeless yet ethical home.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Quote className="h-12 w-12 text-primary/30 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none bg-accent shadow-sm">
              <CardContent className="pt-8">
                <p className="text-lg italic text-muted-foreground mb-8">
                  "Aureate Interiors transformed our house into a home. Their attention to detail and understanding of our personal style was remarkable. Every guest is in awe of our living room."
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full overflow-hidden relative">
                    <Image src="https://picsum.photos/seed/client1/100/100" alt="Client" fill />
                  </div>
                  <div>
                    <p className="font-semibold">Elena Rodriguez</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Homeowner, Malibu</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none bg-accent shadow-sm">
              <CardContent className="pt-8">
                <p className="text-lg italic text-muted-foreground mb-8">
                  "The team's ability to maximize space in our compact city apartment while maintaining a high-end feel was incredible. Professional, efficient, and extremely creative."
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full overflow-hidden relative">
                    <Image src="https://picsum.photos/seed/client2/100/100" alt="Client" fill />
                  </div>
                  <div>
                    <p className="font-semibold">Marcus Chen</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Architectural Firm CEO</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center text-primary-foreground relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to redesign your world?</h2>
              <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
                Schedule a complimentary consultation with our design experts today and start the journey to your dream interior.
              </p>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-10 py-7 text-lg font-semibold shadow-xl">
                <Link href="/contact">Book A Consultation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
