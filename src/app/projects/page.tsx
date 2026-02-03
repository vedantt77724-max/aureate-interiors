
"use client";

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Style = 'All' | 'Modern' | 'Minimalist' | 'Classic' | 'Industrial';
type Room = 'All' | 'Living Room' | 'Kitchen' | 'Bedroom' | 'Office' | 'Outdoor';

export default function ProjectsPage() {
  const [activeStyle, setActiveStyle] = useState<Style>('All');
  const [activeRoom, setActiveRoom] = useState<Room>('All');
  const [mounted, setMounted] = useState(false);

  // Use useEffect to detect when the component has mounted on the client.
  useEffect(() => {
    setMounted(true);
  }, []);

  const db = useFirestore();
  const projectsRef = useMemoFirebase(() => query(collection(db, 'projects'), orderBy('title', 'asc')), [db]);
  const { data: firestoreProjects, isLoading } = useCollection(projectsRef);

  const styles: Style[] = ['All', 'Modern', 'Minimalist', 'Classic', 'Industrial'];
  const rooms: Room[] = ['All', 'Living Room', 'Kitchen', 'Bedroom', 'Office', 'Outdoor'];

  // Combine Firestore projects with placeholders if Firestore is empty.
  // We use useMemo to ensure the calculation is stable.
  const displayProjects = useMemo(() => {
    const basePlaceholders = PlaceHolderImages.filter(img => img.id.startsWith('project-')).map((p) => {
      let style: Style = 'Modern';
      let room: Room = 'Living Room';
      if (p.id === 'project-1') { style = 'Minimalist'; room = 'Living Room'; }
      else if (p.id === 'project-2') { style = 'Industrial'; room = 'Kitchen'; }
      else if (p.id === 'project-3') { style = 'Classic'; room = 'Bedroom'; }
      else if (p.id === 'project-4') { style = 'Modern'; room = 'Office'; }
      else if (p.id === 'project-5') { style = 'Classic'; room = 'Living Room'; }
      return { 
        ...p, 
        style, 
        room, 
        title: p.description.split(' ').slice(0, 3).join(' ') 
      };
    });

    // During hydration (server render and initial client render), 'mounted' is false.
    // We strictly use placeholders to ensure the HTML matches perfectly.
    if (!mounted) return basePlaceholders;

    // After mounting, we can safely switch to Firestore data if it exists.
    return (firestoreProjects && firestoreProjects.length > 0) 
      ? firestoreProjects 
      : basePlaceholders;
  }, [firestoreProjects, mounted]);

  const filteredProjects = useMemo(() => {
    return displayProjects.filter(p => {
      const styleMatch = activeStyle === 'All' || p.style === activeStyle;
      const roomMatch = activeRoom === 'All' || p.room === activeRoom;
      return styleMatch && roomMatch;
    });
  }, [displayProjects, activeStyle, activeRoom]);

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
        {(isLoading && mounted) ? (
          <div className="flex justify-center py-20"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <div key={project.id} className="group relative">
                  <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl bg-accent border border-primary/10">
                    <Image
                      src={project.imageUrl}
                      alt={project.title || "Project"}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-1000"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                      <h3 className="text-white text-2xl font-bold leading-tight">{project.title}</h3>
                      {project.description && <p className="text-white/70 text-sm mt-2 line-clamp-2">{project.description}</p>}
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
        )}
      </div>
    </div>
  );
}
