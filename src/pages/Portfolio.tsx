 import { useEffect, useState } from 'react';
 import Header from '@/components/layout/Header';
 import Footer from '@/components/layout/Footer';
 import WhatsAppButton from '@/components/WhatsAppButton';
 import { useLanguage } from '@/contexts/LanguageContext';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
 import { supabase } from '@/integrations/supabase/client';
 import type { Tables } from '@/integrations/supabase/types';
 
 const Portfolio = () => {
   const { t } = useLanguage();
   const [projects, setProjects] = useState<Tables<'projects'>[]>([]);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     const fetchProjects = async () => {
       const { data } = await supabase
         .from('projects')
         .select('*')
         .eq('published', true)
         .order('created_at', { ascending: false });
       setProjects(data || []);
       setLoading(false);
     };
     fetchProjects();
   }, []);
 
   return (
     <div className="min-h-screen bg-background">
       <Header />
       <main className="pt-20">
         {/* Hero */}
         <section className="py-20 md:py-32 bg-card">
           <div className="container mx-auto px-4 text-center">
             <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
               {t('nav.portfolio')}
             </h1>
             <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
               Explore our latest projects and see how we've helped businesses grow online.
             </p>
           </div>
         </section>
 
         {/* Projects Grid */}
         <section className="py-20 bg-background">
           <div className="container mx-auto px-4">
             {loading ? (
               <div className="flex justify-center py-20">
                 <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
               </div>
             ) : projects.length === 0 ? (
               <div className="text-center py-20 text-muted-foreground">
                 No projects available yet.
               </div>
             ) : (
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               {projects.map((project) => (
                 <div
                   key={project.id}
                   className="group rounded-3xl overflow-hidden bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
                 >
                   <div className="aspect-video overflow-hidden">
                     <img
                       src={project.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'}
                       alt={project.title}
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                     />
                   </div>
                   <div className="p-6">
                     <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                       {project.category || 'Project'}
                     </span>
                      <h3 className="text-xl font-semibold text-foreground mt-4 mb-2">
                       {project.title}
                     </h3>
                      <p className="text-muted-foreground text-sm mb-4">
                       {project.description || ''}
                     </p>
                      <Link 
                        to={`/portfolio/${project.id}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all"
                      >
                        View Details <ArrowRight className="w-4 h-4" />
                      </Link>
                   </div>
                 </div>
               ))}
             </div>
             )}
           </div>
         </section>
       </main>
       <Footer />
       <WhatsAppButton />
     </div>
   );
 };
 
 export default Portfolio;