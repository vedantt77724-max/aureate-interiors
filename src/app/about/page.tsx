
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
  const teamLead = PlaceHolderImages.find(img => img.id === 'team-lead');

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src="https://picsum.photos/seed/aureate-about-main/800/1000" 
              alt="Design Studio" 
              fill 
              className="object-cover"
              data-ai-hint="design studio"
            />
          </div>
          <div>
            <span className="text-secondary font-semibold uppercase tracking-[0.2em] text-xs mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">Elevating Living Through <span className="text-primary italic">Aureate</span> Design</h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              Founded in 2008, Aureate Interiors began with a simple belief: every space has a story to tell. Our mission is to help you articulate that story through sophisticated materials, intelligent layouts, and timeless aesthetics.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              "Aureate" means made of gold or brilliant in color. To us, it represents the standard of excellence we strive for in every project. We don't just decorate; we innovate.
            </p>
            
            <div className="grid grid-cols-2 gap-8 py-8 border-t border-border">
              <div>
                <h4 className="text-4xl font-headline font-bold text-primary mb-2">15+</h4>
                <p className="text-sm uppercase tracking-widest text-muted-foreground">Years in Industry</p>
              </div>
              <div>
                <h4 className="text-4xl font-headline font-bold text-primary mb-2">12</h4>
                <p className="text-sm uppercase tracking-widest text-muted-foreground">Creative Experts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="bg-accent rounded-[3rem] p-12 md:p-24 mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Design Philosophy</h2>
            <p className="text-muted-foreground">The pillars of our creative approach</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Functional Art", desc: "We believe furniture and spatial layout should be as beautiful to look at as they are practical to use." },
              { title: "Authentic Materials", desc: "We prioritize natural stones, sustainable woods, and artisanal fabrics that age gracefully." },
              { title: "Client Focused", desc: "Your lifestyle is our blueprint. We listen, adapt, and exceed expectations by putting you first." }
            ].map((v, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-primary font-bold text-xl">0{i+1}</div>
                <h3 className="text-2xl font-headline font-semibold mb-4">{v.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-secondary font-semibold uppercase tracking-[0.2em] text-xs mb-4 block">The Experts</span>
              <h2 className="text-4xl md:text-5xl font-bold">Meet the Visionaries</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Sophia Aureate", role: "Creative Director", img: "https://picsum.photos/seed/team1/400/500" },
              { name: "Julian Thorne", role: "Lead Architect", img: "https://picsum.photos/seed/team2/400/500" },
              { name: "Elena Brooks", role: "Interior Stylist", img: "https://picsum.photos/seed/team3/400/500" },
              { name: "Marcus Vane", role: "Project Manager", img: "https://picsum.photos/seed/team4/400/500" }
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="relative h-80 rounded-2xl overflow-hidden mb-6">
                  <Image src={member.img} alt={member.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary text-sm uppercase tracking-widest font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
