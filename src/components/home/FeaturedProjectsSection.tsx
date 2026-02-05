 import { useEffect, useState } from 'react';
 import { Link } from 'react-router-dom';
 import { supabase } from '@/integrations/supabase/client';
 import type { Tables } from '@/integrations/supabase/types';
 import { ArrowRight, ExternalLink } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 import { useLanguage } from '@/contexts/LanguageContext';
 
 const FeaturedProjectsSection = () => {
   const { t } = useLanguage();
   const [projects, setProjects] = useState<Tables<'projects'>[]>([]);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     const fetchProjects = async () => {
       const { data } = await supabase
         .from('projects')
         .select('*')
         .eq('published', true)
         .eq('featured', true)
         .order('created_at', { ascending: false })
         .limit(3);
       setProjects(data || []);
       setLoading(false);
     };
     fetchProjects();
   }, []);
 
   if (loading || projects.length === 0) return null;
 
   return (
     <section className="py-20 md:py-32 bg-background relative overflow-hidden">
       {/* Background gradient */}
       <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-transparent" />
       
       <div className="container mx-auto px-4 relative z-10">
         {/* Header */}
         <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
           <div>
             <span className="text-primary font-medium mb-2 block">Our Work</span>
             <h2 className="text-3xl md:text-4xl font-bold text-foreground">
               Featured Projects
             </h2>
           </div>
           <Link to="/portfolio" className="mt-4 md:mt-0">
             <Button variant="outline" className="gap-2">
               View All Projects
               <ArrowRight className="w-4 h-4" />
             </Button>
           </Link>
         </div>
 
         {/* Projects Grid */}
         <div className="grid md:grid-cols-3 gap-6">
           {projects.map((project, index) => (
             <Link
               key={project.id}
               to={`/portfolio/${project.id}`}
               className={`group relative rounded-3xl overflow-hidden ${
                 index === 0 ? 'md:col-span-2 md:row-span-2' : ''
               }`}
             >
               <div className={`aspect-video ${index === 0 ? 'md:aspect-square' : ''} overflow-hidden`}>
                 <img
                   src={project.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'}
                   alt={project.title}
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                 />
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
               <div className="absolute bottom-0 left-0 right-0 p-6">
                 <span className="text-xs font-medium text-primary bg-primary/20 backdrop-blur-sm px-3 py-1 rounded-full">
                   {project.category || 'Project'}
                 </span>
                 <h3 className={`font-bold text-foreground mt-3 flex items-center gap-2 ${
                   index === 0 ? 'text-2xl md:text-3xl' : 'text-xl'
                 }`}>
                   {project.title}
                   <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                 </h3>
                 <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                   {project.description}
                 </p>
               </div>
             </Link>
           ))}
         </div>
       </div>
     </section>
   );
 };
 
 export default FeaturedProjectsSection;