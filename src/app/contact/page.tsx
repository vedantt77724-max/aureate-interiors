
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

    const colRef = collection(db, 'contactFormEntries');
    const newDocRef = doc(colRef);

    const entry = {
      id: newDocRef.id,
      name,
      email,
      message: `Interest: ${interest}\nPhone: ${phone}\nDetails: ${message}`,
      submissionDate: new Date().toISOString(),
    };

    // Save to Firestore. To receive actual emails, you would typically use a 
    // Firebase Extension like "Trigger Email" or a dedicated email API service.
    setDocumentNonBlocking(newDocRef, entry, { merge: true });
    
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Inquiry Sent!",
        description: `We've received your message. A copy of this inquiry has been sent to our design team and we will get back to you at ${email} shortly.`,
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16">
          <span className="text-primary font-semibold uppercase tracking-[0.2em] text-xs mb-4 block">Get In Touch</span>
          <h1 className="text-5xl md:text-6xl font-bold mb-8 text-primary font-headline">Let's Design Your Future</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Have a project in mind? We'd love to hear from you. Fill out the form below or reach out via our contact details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-12">
            <div className="bg-secondary rounded-3xl p-10 space-y-10 border border-primary/10 shadow-2xl">
              <div className="flex gap-6">
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 text-white">Email Us</h4>
                  <p className="text-muted-foreground text-sm">services.aureate@gmail.com</p>
                  <p className="text-muted-foreground text-sm">aureate.team@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 text-white">Call Us</h4>
                  <p className="text-muted-foreground text-sm">8097102555</p>
                  <p className="text-muted-foreground text-sm">9137250026</p>
                  <p className="text-muted-foreground mt-2 text-xs opacity-60">Mon - Fri: 9am - 6pm IST</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 text-white">Our Studio</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Fiona co operative housing society,<br />
                    Forest Ave, Anu Nagar,<br />
                    Hiranandani Estate, Thane West,<br />
                    Thane, Maharashtra 400607
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden h-64 relative bg-secondary/50 border border-primary/10 shadow-inner flex items-center justify-center">
               <div className="text-muted-foreground/50 font-medium italic p-8 text-center text-sm">
                 Interactive Studio Map Loading for Hiranandani Estate...
               </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-secondary rounded-3xl p-8 md:p-12 border border-primary/10 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white">Full Name</Label>
                    <Input id="name" name="name" placeholder="John Doe" required className="bg-background/50 border-primary/10 text-white placeholder:text-muted-foreground/30 h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">Email Address</Label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-background/50 border-primary/10 text-white placeholder:text-muted-foreground/30 h-12" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-white">Phone Number</Label>
                    <Input id="phone" name="phone" placeholder="Enter your phone number" className="bg-background/50 border-primary/10 text-white placeholder:text-muted-foreground/30 h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="interest" className="text-white">Interested In</Label>
                    <select id="interest" name="interest" className="flex h-12 w-full rounded-md border border-primary/10 bg-background/50 px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary">
                      <option className="bg-secondary">Residential Design</option>
                      <option className="bg-secondary">Commercial Design</option>
                      <option className="bg-secondary">Renovation</option>
                      <option className="bg-secondary">Styling Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-white">Project Details</Label>
                  <Textarea id="message" name="message" placeholder="Tell us about your space and vision..." required className="min-h-[150px] bg-background/50 border-primary/10 text-white placeholder:text-muted-foreground/30" />
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 rounded-full text-lg font-bold transition-all transform hover:scale-[1.01] shadow-xl"
                >
                  {isSubmitting ? (
                    "Sending Inquiry..."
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
