
"use client";

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, ArrowLeft, Loader2, Mail, Calendar, Phone } from 'lucide-react';
import Link from 'next/link';

export default function AdminContactsPage() {
  const db = useFirestore();
  const contactsRef = useMemoFirebase(() => query(collection(db, 'contactFormEntries'), orderBy('submissionDate', 'desc')), [db]);
  const { data: contacts, isLoading } = useCollection(contactsRef);

  const handleDelete = (id: string) => {
    if (confirm('Delete this message?')) {
      const docRef = doc(db, 'contactFormEntries', id);
      deleteDocumentNonBlocking(docRef);
    }
  };

  if (isLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="container mx-auto px-4 py-16">
      <Link href="/admin" className="mb-8 inline-flex items-center text-primary hover:underline">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
      </Link>

      <h1 className="mb-8 font-headline text-4xl font-bold">Client Inquiries</h1>

      <div className="space-y-6">
        {contacts && contacts.length > 0 ? (
          contacts.map((contact) => (
            <Card key={contact.id} className="border-primary/10 bg-accent">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold">{contact.name}</CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {contact.email}</span>
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(contact.submissionDate).toLocaleDateString()}</span>
                  </CardDescription>
                </div>
                <Button variant="destructive" size="icon" onClick={() => handleDelete(contact.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="whitespace-pre-wrap rounded-lg bg-background/50 p-4 text-sm leading-relaxed border border-primary/5">
                  {contact.message}
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-20 bg-accent rounded-3xl border border-dashed border-primary/20">
            <p className="text-muted-foreground text-xl">No inquiries found yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
