
import { Paintbrush, Home, Layout, Ruler, Lightbulb, Users } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ServicesPage() {
  const services = [
    {
      title: "Residential Design",
      description: "Full-service interior design for homes, apartments, and villas. From conceptual sketches to final installation.",
      icon: <Home className="h-8 w-8 text-primary" />,
      features: ["Space Planning", "Concept Development", "3D Visualization"],
      img: "https://picsum.photos/seed/service1/600/400"
    },
    {
      title: "Commercial Spaces",
      description: "Enhance your business environment with designs that promote productivity and reflect your brand identity.",
      icon: <Layout className="h-8 w-8 text-primary" />,
      features: ["Office Design", "Retail Interiors", "Boutique Hospitality"],
      img: "https://picsum.photos/seed/service2/600/400"
    },
    {
      title: "Custom Furniture",
      description: "Bespoke furniture pieces designed specifically for your space, handcrafted by expert artisans.",
      icon: <Ruler className="h-8 w-8 text-primary" />,
      features: ["Material Selection", "Technical Drawings", "Local Craftsmanship"],
      img: "https://picsum.photos/seed/service3/600/400"
    },
    {
      title: "Lighting Design",
      description: "Transform the atmosphere of your space with professional lighting schemes that balance mood and function.",
      icon: <Lightbulb className="h-8 w-8 text-primary" />,
      features: ["Natural Light Audit", "Custom Fixtures", "Smart Control Integration"],
      img: "https://picsum.photos/seed/service4/600/400"
    },
    {
      title: "Styling & Consultation",
      description: "One-on-one expert advice for refreshing your current space with new decor, art, and accessories.",
      icon: <Paintbrush className="h-8 w-8 text-primary" />,
      features: ["Art Curation", "Texture Palette", "Shopping Assistance"],
      img: "https://picsum.photos/seed/service5/600/400"
    },
    {
      title: "Renovation Management",
      description: "End-to-end management of renovation projects, coordinating with contractors and vendors.",
      icon: <Users className="h-8 w-8 text-primary" />,
      features: ["Project Oversight", "Budget Management", "Quality Control"],
      img: "https://picsum.photos/seed/service6/600/400"
    }
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="max-w-3xl mb-24">
          <span className="text-secondary font-semibold uppercase tracking-[0.2em] text-xs mb-4 block">What We Do</span>
          <h1 className="text-5xl md:text-6xl font-bold mb-8">Comprehensive Design Services</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            At Aureate, we offer a full spectrum of interior design services tailored to meet the diverse needs of our clients. Every project is a unique journey.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <Card key={idx} className="overflow-hidden border-none bg-accent group shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-64">
                <Image 
                  src={service.img} 
                  alt={service.title} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint="interior design"
                />
                <div className="absolute top-4 left-4 bg-white p-3 rounded-xl shadow-lg">
                  {service.icon}
                </div>
              </div>
              <CardHeader className="pt-8 px-8">
                <CardTitle className="text-2xl font-headline mb-3">{service.title}</CardTitle>
                <CardDescription className="text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <div className="flex flex-wrap gap-2 mt-4">
                  {service.features.map(f => (
                    <span key={f} className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {f}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Simple 4-Step Process</h2>
            <p className="text-muted-foreground">How we bring your vision to life</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-0 w-full h-0.5 bg-border -z-10"></div>
            {[
              { step: "01", title: "Consultation", desc: "We discuss your vision, budget, and project requirements." },
              { step: "02", title: "Concept", desc: "We present mood boards, palettes, and spatial layouts." },
              { step: "03", title: "Refine", desc: "Detailed 3D designs and material selection for your approval." },
              { step: "04", title: "Deliver", desc: "Execution and styling to perfection. Welcome home." }
            ].map((p, i) => (
              <div key={i} className="bg-background p-6 rounded-2xl border border-border text-center md:text-left">
                <span className="text-4xl font-headline font-bold text-primary/30 mb-4 block">{p.step}</span>
                <h4 className="text-xl font-bold mb-3">{p.title}</h4>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-32 text-center bg-secondary p-16 rounded-[3rem] text-secondary-foreground">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Ready to start your next project?</h2>
          <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-10">
            Let's Collaborate
          </Button>
        </div>
      </div>
    </div>
  );
}
