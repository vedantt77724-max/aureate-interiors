
"use client";

import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { useFirestore } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function ContactPage() {
  const { toast } = useToast();
  const db = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const interest = formData.get('interest') as string;
    const message = formData.get('message') as string;

    // To satisfy security rules, we generate the ID client-side and include it in the document
    const colRef = collection(db, 'contactFormEntries');
    const newDocRef = doc(colRef);

    const entry = {
      id: newDocRef.id,
      name,
      email,
      message: `Interest: ${interest}\nPhone: ${phone}\nDetails: ${message}`,
      submissionDate: new Date().toISOString(),
    };

    try {
      // Use setDocumentNonBlocking to perform the write
      setDocumentNonBlocking(newDocRef, entry, { merge: true });
      
      // Provide immediate feedback while the write happens in the background
      setTimeout(() => {
        setIsSubmitting(false);
        toast({
          title: "Inquiry Sent!",
          description: "We've received your message and will get back to you at " + email + " shortly.",
        });
        (e.target as HTMLFormElement).reset();
      }, 1000);
    } catch (error) {
      setIsSubmitting(false);
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: "There was a problem sending your inquiry. Please try again or call us directly.",
      });
    }
  };

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16">
          <span className="text-secondary font-semibold uppercase tracking-[0.2em] text-xs mb-4 block">Get In Touch</span>
          <h1 className="text-5xl md:text-6xl font-bold mb-8 text-primary">Let's Design Your Future</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Have a project in mind? We'd love to hear from you. Fill out the form below or reach out via our contact details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="bg-accent rounded-3xl p-10 space-y-10 border border-border">
              <div className="flex gap-6">
                <div className="h-12 w-12 bg-primary/20 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Email Us</h4>
                  <p className="text-muted-foreground">services.aureate@gmail.com</p>
                  <p className="text-muted-foreground">aureate.team@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="h-12 w-12 bg-primary/20 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Call Us</h4>
                  <p className="text-muted-foreground">8097102555</p>
                  <p className="text-muted-foreground">9137250026</p>
                  <p className="text-muted-foreground mt-2 text-xs opacity-70">Mon - Fri: 9am - 6pm IST</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="h-12 w-12 bg-primary/20 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2">Our Studio</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Fiona co operative housing society, Forest Ave, Anu Nagar,<br />
                    Hiranandani Estate, Thane West, Thane,<br />
                    Maharashtra 400607
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-3xl overflow-hidden h-64 relative bg-muted border border-border shadow-inner">
               <div className="absolute inset-0 flex items-center justify-center text-muted-foreground font-medium italic p-8 text-center">
                 Interactive Studio Map Loading for Hiranandani Estate...
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-background rounded-3xl p-8 md:p-12 border border-border shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" placeholder="John Doe" required className="bg-accent/50 border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-accent/50 border-border" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" placeholder="Enter your phone number" className="bg-accent/50 border-border" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="interest">Interested In</Label>
                    <select id="interest" name="interest" className="flex h-10 w-full rounded-md border border-border bg-accent/50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                      <option>Residential Design</option>
                      <option>Commercial Design</option>
                      <option>Renovation</option>
                      <option>Styling Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Project Details</Label>
                  <Textarea id="message" name="message" placeholder="Tell us about your space and vision..." required className="min-h-[150px] bg-accent/50 border-border" />
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 rounded-full text-lg font-bold transition-all transform hover:scale-[1.02]"
                >
                  {isSubmitting ? (
                    "Sending Message..."
                  ) : (
                    <>
                      Send Inquiry <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
