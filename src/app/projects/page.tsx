
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

type Style = 'All' | 'Modern' | 'Minimalist' | 'Classic' | 'Industrial';
type Room = 'All' | 'Living Room' | 'Kitchen' | 'Bedroom' | 'Office' | 'Outdoor';

export default function ProjectsPage() {
  const [activeStyle, setActiveStyle] = useState<Style>('All');
  const [activeRoom, setActiveRoom] = useState<Room>('All');

  const styles: Style[] = ['All', 'Modern', 'Minimalist', 'Classic', 'Industrial'];
  const rooms: Room[] = ['All', 'Living Room', 'Kitchen', 'Bedroom', 'Office', 'Outdoor'];

  // Categorizing projects for a rich gallery experience
  const allProjects = PlaceHolderImages.filter(img => img.id.startsWith('project-')).map((p) => {
    let style: Style = 'Modern';
    let room: Room = 'Living Room';

    if (p.id === 'project-1') { style = 'Minimalist'; room = 'Living Room'; }
    else if (p.id === 'project-2') { style = 'Industrial'; room = 'Kitchen'; }
    else if (p.id === 'project-3') { style = 'Classic'; room = 'Bedroom'; }
    else if (p.id === 'project-4') { style = 'Modern'; room = 'Office'; }
    else if (p.id === 'project-5') { style = 'Classic'; room = 'Living Room'; }
    else if (p.id === 'project-6') { style = 'Modern'; room = 'Office'; }
    else if (p.id === 'project-7') { style = 'Classic'; room = 'Living Room'; }
    else if (p.id === 'project-8') { style = 'Modern'; room = 'Kitchen'; }
    else if (p.id === 'project-9') { style = 'Modern'; room = 'Outdoor'; }
    else if (p.id === 'project-10') { style = 'Modern'; room = 'Bedroom'; }
    else if (p.id === 'project-11') { style = 'Modern'; room = 'Bedroom'; }

    return { ...p, style, room };
  });

  const filteredProjects = allProjects.filter(p => {
    const styleMatch = activeStyle === 'All' || p.style === activeStyle;
    const roomMatch = activeRoom === 'All' || p.room === activeRoom;
    return styleMatch && roomMatch;
  });

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16">
          <span className="text-secondary font-semibold uppercase tracking-[0.2em] text-xs mb-4 block">Portfolio</span>
          <h1 className="text-5xl md:text-6xl font-bold mb-8">Our Creative Portfolio</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            From urban lofts to luxury estates, explore our curated selection of award-winning interior transformations.
          </p>
        </div>

        {/* Filters */}
        <div className="space-y-8 mb-16">
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Filter by Style</h3>
            <div className="flex flex-wrap gap-2">
              {styles.map(style => (
                <Button
                  key={style}
                  variant={activeStyle === style ? 'default' : 'outline'}
                  onClick={() => setActiveStyle(style)}
                  className="rounded-full px-6 transition-all"
                >
                  {style}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Filter by Room</h3>
            <div className="flex flex-wrap gap-2">
              {rooms.map(room => (
                <Button
                  key={room}
                  variant={activeRoom === room ? 'secondary' : 'outline'}
                  onClick={() => setActiveRoom(room)}
                  className="rounded-full px-6 transition-all"
                >
                  {room}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <div key={project.id} className="group relative">
                <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl bg-accent border border-primary/10">
                  <Image
                    src={project.imageUrl}
                    alt={project.description}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    data-ai-hint={project.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <div className="flex gap-2 mb-4">
                      <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 bg-primary text-primary-foreground rounded-full">
                        {project.style}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 bg-secondary text-secondary-foreground rounded-full">
                        {project.room}
                      </span>
                    </div>
                    <h3 className="text-white text-2xl font-bold leading-tight">{project.description}</h3>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-2xl text-muted-foreground">No projects matching your selection. Try different filters.</p>
              <Button 
                variant="link" 
                onClick={() => {setActiveStyle('All'); setActiveRoom('All');}}
                className="text-primary mt-4"
              >
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
