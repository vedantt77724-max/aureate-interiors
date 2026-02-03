
"use client";

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, deleteDoc } from 'firebase/firestore';
import { setDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, ArrowLeft, Loader2, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ManageProjectsPage() {
  const db = useFirestore();
  const projectsRef = useMemoFirebase(() => collection(db, 'projects'), [db]);
  const { data: projects, isLoading } = useCollection(projectsRef);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    style: 'Modern',
    roomType: 'Living Room'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDocRef = doc(projectsRef);
    const project = {
      ...formData,
      id: newDocRef.id,
    };
    setDocumentNonBlocking(newDocRef, project, { merge: true });
    setFormData({ title: '', description: '', imageUrl: '', style: 'Modern', roomType: 'Living Room' });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      const docRef = doc(db, 'projects', id);
      deleteDocumentNonBlocking(docRef);
    }
  };

  if (isLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="container mx-auto px-4 py-16">
      <Link href="/admin" className="mb-8 inline-flex items-center text-primary hover:underline">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <Card className="border-primary/20 bg-secondary">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Add New Project</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Project Title</Label>
                  <Input 
                    value={formData.title} 
                    onChange={e => setFormData({...formData, title: e.target.value})} 
                    required 
                    className="bg-background/50 border-primary/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea 
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})} 
                    required 
                    className="bg-background/50 border-primary/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Image URL</Label>
                  <Input 
                    value={formData.imageUrl} 
                    onChange={e => setFormData({...formData, imageUrl: e.target.value})} 
                    required 
                    placeholder="https://images.unsplash.com/..."
                    className="bg-background/50 border-primary/10"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Style</Label>
                    <select 
                      className="flex h-10 w-full rounded-md border border-primary/10 bg-background/50 px-3 py-2 text-sm"
                      value={formData.style}
                      onChange={e => setFormData({...formData, style: e.target.value})}
                    >
                      <option>Modern</option>
                      <option>Classic</option>
                      <option>Minimalist</option>
                      <option>Industrial</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Room</Label>
                    <select 
                      className="flex h-10 w-full rounded-md border border-primary/10 bg-background/50 px-3 py-2 text-sm"
                      value={formData.roomType}
                      onChange={e => setFormData({...formData, roomType: e.target.value})}
                    >
                      <option>Living Room</option>
                      <option>Kitchen</option>
                      <option>Bedroom</option>
                      <option>Office</option>
                    </select>
                  </div>
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  <Plus className="mr-2 h-4 w-4" /> Save Project
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-8">
          <h2 className="mb-6 font-headline text-3xl font-bold">Current Portfolio</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {projects?.map(project => (
              <Card key={project.id} className="overflow-hidden border-primary/10 bg-accent group">
                <div className="relative h-48 w-full">
                  <Image src={project.imageUrl} alt={project.title} fill className="object-cover" />
                </div>
                <CardContent className="p-4 flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg">{project.title}</h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{project.style} • {project.roomType}</p>
                  </div>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(project.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
