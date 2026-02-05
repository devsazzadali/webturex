 import { Star, Quote } from 'lucide-react';
 import { useLanguage } from '@/contexts/LanguageContext';
 
 const testimonials = [
   {
     name: 'Sarah Johnson',
     role: 'CEO, FashionHub',
     avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
     content: 'WebTurex transformed our online presence completely. The e-commerce platform they built increased our sales by 300% in just 6 months.',
     rating: 5,
   },
   {
     name: 'Michael Chen',
     role: 'Founder, TechStart',
     avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
     content: 'The SaaS platform WebTurex developed for us is incredibly robust. Their attention to detail and technical expertise is unmatched.',
     rating: 5,
   },
   {
     name: 'Emily Rodriguez',
     role: 'Marketing Director, GreenLife',
     avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
     content: 'Professional, responsive, and delivered beyond expectations. Our marketplace handles thousands of vendors seamlessly.',
     rating: 5,
   },
 ];
 
 const TestimonialsSection = () => {
   const { t } = useLanguage();
 
   return (
     <section className="py-20 md:py-32 bg-card relative overflow-hidden">
       {/* Background decoration */}
       <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
       
       <div className="container mx-auto px-4 relative z-10">
         {/* Header */}
         <div className="text-center max-w-2xl mx-auto mb-16">
           <span className="text-primary font-medium mb-2 block">Testimonials</span>
           <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
             What Our Clients Say
           </h2>
           <p className="text-muted-foreground">
             Don't just take our word for it. Here's what our clients have to say about working with us.
           </p>
         </div>
 
         {/* Testimonials Grid */}
         <div className="grid md:grid-cols-3 gap-8">
           {testimonials.map((testimonial, index) => (
             <div
               key={index}
               className="relative p-8 rounded-3xl bg-background border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300"
             >
               <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
               
               {/* Rating */}
               <div className="flex gap-1 mb-4">
                 {Array.from({ length: testimonial.rating }).map((_, i) => (
                   <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                 ))}
               </div>
               
               {/* Content */}
               <p className="text-muted-foreground mb-6 leading-relaxed">
                 "{testimonial.content}"
               </p>
               
               {/* Author */}
               <div className="flex items-center gap-4">
                 <img
                   src={testimonial.avatar}
                   alt={testimonial.name}
                   className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                 />
                 <div>
                   <div className="font-semibold text-foreground">{testimonial.name}</div>
                   <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                 </div>
               </div>
             </div>
           ))}
         </div>
       </div>
     </section>
   );
 };
 
 export default TestimonialsSection;