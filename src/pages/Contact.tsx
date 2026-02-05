 import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
 import Header from '@/components/layout/Header';
 import Footer from '@/components/layout/Footer';
 import WhatsAppButton from '@/components/WhatsAppButton';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Textarea } from '@/components/ui/textarea';
 import { Mail, Phone, MapPin, Send } from 'lucide-react';
 import { toast } from 'sonner';
 import { supabase } from '@/integrations/supabase/client';
 
 const Contact = () => {
   const { t } = useLanguage();
  const [searchParams] = useSearchParams();
   const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    const service = searchParams.get('service');
    if (service) {
      setFormData(prev => ({
        ...prev,
        subject: `Inquiry about ${service}`,
        message: `Hi, I'm interested in your ${service} service. Please provide more details about pricing and timeline.`,
      }));
    }
  }, [searchParams]);
 
   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
     e.preventDefault();
     setLoading(true);
    
    const { error } = await supabase
      .from('contact_submissions')
      .insert([formData]);
    
    if (error) {
      toast.error('Failed to send message. Please try again.');
    } else {
      toast.success('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
    
     setLoading(false);
   };
 
   return (
     <div className="min-h-screen bg-background">
       <Header />
       <main className="pt-20">
         {/* Hero */}
         <section className="py-20 md:py-32 bg-card">
           <div className="container mx-auto px-4 text-center">
             <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
               {t('footer.contact')}
             </h1>
             <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
               Have a project in mind? Let's discuss how we can help you achieve your goals.
             </p>
           </div>
         </section>
 
         {/* Contact Section */}
         <section className="py-20 bg-background">
           <div className="container mx-auto px-4">
             <div className="grid lg:grid-cols-2 gap-12">
               {/* Contact Info */}
               <div>
                 <h2 className="text-2xl font-bold text-foreground mb-8">Get in Touch</h2>
                 <div className="space-y-6">
                   <a
                     href="mailto:hello@webturex.com"
                     className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
                   >
                     <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                       <Mail className="w-6 h-6 text-primary" />
                     </div>
                     <div>
                       <p className="text-sm text-muted-foreground">Email</p>
                       <p className="font-medium text-foreground">hello@webturex.com</p>
                     </div>
                   </a>
                   <a
                     href="tel:+8801700000000"
                     className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
                   >
                     <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                       <Phone className="w-6 h-6 text-primary" />
                     </div>
                     <div>
                       <p className="text-sm text-muted-foreground">Phone</p>
                       <p className="font-medium text-foreground">+880 1700 000 000</p>
                     </div>
                   </a>
                   <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border">
                     <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                       <MapPin className="w-6 h-6 text-primary" />
                     </div>
                     <div>
                       <p className="text-sm text-muted-foreground">Address</p>
                       <p className="font-medium text-foreground">Dhaka, Bangladesh</p>
                     </div>
                   </div>
                 </div>
               </div>
 
               {/* Contact Form */}
               <div className="p-8 rounded-3xl bg-card border border-border">
                 <h2 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h2>
                 <form onSubmit={handleSubmit} className="space-y-6">
                   <div className="grid sm:grid-cols-2 gap-4">
                     <div>
                       <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                      <Input 
                        placeholder="Your name" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required 
                      />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <Input 
                        type="email" 
                        placeholder="your@email.com" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required 
                      />
                     </div>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                    <Input 
                      placeholder="How can we help?" 
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required 
                    />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <Textarea 
                      placeholder="Tell us about your project..." 
                      rows={5} 
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required 
                    />
                   </div>
                   <Button type="submit" size="lg" className="w-full" disabled={loading}>
                     {loading ? 'Sending...' : 'Send Message'}
                     <Send className="w-4 h-4" />
                   </Button>
                 </form>
               </div>
             </div>
           </div>
         </section>
       </main>
       <Footer />
       <WhatsAppButton />
     </div>
   );
 };
 
 export default Contact;