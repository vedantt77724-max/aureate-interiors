
"use client";

import { useState } from 'react';
import { useUser, useAuth } from '@/firebase';
import { initiateEmailSignIn } from '@/firebase/non-blocking-login';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LayoutDashboard, FolderKanban, Laptop, MessageSquare, LogOut, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { signOut } from 'firebase/auth';

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    initiateEmailSignIn(auth, email, password);
  };

  if (isUserLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-20">
        <Card className="w-full max-w-md border-primary/20 bg-secondary">
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl text-primary">Admin Access</CardTitle>
            <CardDescription className="text-muted-foreground uppercase tracking-widest text-xs">
              Manage Aureate Content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="bg-background/50 border-primary/10" 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="bg-background/50 border-primary/10" 
                  required 
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Enter Dashboard
              </Button>
            </form>
            <p className="mt-4 text-center text-[10px] text-muted-foreground uppercase tracking-tighter">
              Authorized Personnel Only
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-12 flex items-center justify-between border-b border-primary/10 pb-8">
        <div>
          <h1 className="font-headline text-4xl font-bold">Studio Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.email}</p>
        </div>
        <Button variant="outline" onClick={() => signOut(auth)} className="border-primary/20 text-primary hover:bg-primary/10">
          <LogOut className="mr-2 h-4 w-4" /> Sign Out
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <AdminCard 
          title="Portfolio" 
          description="Add or edit your design projects" 
          icon={<FolderKanban className="h-8 w-8 text-primary" />} 
          href="/admin/projects" 
        />
        <AdminCard 
          title="Services" 
          description="Update your firm's offerings" 
          icon={<Laptop className="h-8 w-8 text-primary" />} 
          href="/admin/services" 
        />
        <AdminCard 
          title="Inquiries" 
          description="View client contact submissions" 
          icon={<MessageSquare className="h-8 w-8 text-primary" />} 
          href="/admin/contacts" 
        />
      </div>
    </div>
  );
}

function AdminCard({ title, description, icon, href }: { title: string, description: string, icon: React.ReactNode, href: string }) {
  return (
    <Link href={href}>
      <Card className="h-full border-primary/10 bg-accent transition-all hover:scale-[1.02] hover:border-primary/40 cursor-pointer">
        <CardHeader>
          <div className="mb-4">{icon}</div>
          <CardTitle className="text-2xl font-bold">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
