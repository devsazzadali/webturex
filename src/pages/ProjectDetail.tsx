 import { useEffect, useState } from 'react';
 import { useParams, Link } from 'react-router-dom';
 import Header from '@/components/layout/Header';
 import Footer from '@/components/layout/Footer';
 import WhatsAppButton from '@/components/WhatsAppButton';
 import { supabase } from '@/integrations/supabase/client';
 import type { Tables } from '@/integrations/supabase/types';
 import { ArrowLeft, ExternalLink, Calendar } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 import { format } from 'date-fns';
 
 const ProjectDetail = () => {
   const { id } = useParams();
   const [project, setProject] = useState<Tables<'projects'> | null>(null);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     const fetchProject = async () => {
       if (!id) return;
       const { data } = await supabase
         .from('projects')
         .select('*')
         .eq('id', id)
         .eq('published', true)
         .maybeSingle();
       setProject(data);
       setLoading(false);
     };
     fetchProject();
   }, [id]);
 
   if (loading) {
     return (
       <div className="min-h-screen bg-background">
         <Header />
         <main className="pt-20 flex items-center justify-center min-h-[60vh]">
           <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
         </main>
         <Footer />
       </div>
     );
   }
 
   if (!project) {
     return (
       <div className="min-h-screen bg-background">
         <Header />
         <main className="pt-20">
           <div className="container mx-auto px-4 py-20 text-center">
             <h1 className="text-3xl font-bold text-foreground mb-4">Project Not Found</h1>
             <p className="text-muted-foreground mb-8">The project you're looking for doesn't exist.</p>
             <Link to="/portfolio">
               <Button>
                 <ArrowLeft className="w-4 h-4 mr-2" />
                 Back to Portfolio
               </Button>
             </Link>
           </div>
         </main>
         <Footer />
       </div>
     );
   }
 
   return (
     <div className="min-h-screen bg-background">
       <Header />
       <main className="pt-20">
         {/* Hero Image */}
         <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
           <img
             src={project.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80'}
             alt={project.title}
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
         </div>
 
         {/* Content */}
         <div className="container mx-auto px-4 -mt-32 relative z-10">
           <div className="max-w-4xl mx-auto">
             <Link to="/portfolio" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
               <ArrowLeft className="w-4 h-4" />
               Back to Portfolio
             </Link>
             
             <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border">
               <div className="flex flex-wrap items-center gap-3 mb-6">
                 <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                   {project.category || 'Project'}
                 </span>
                 {project.featured && (
                   <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                     Featured
                   </span>
                 )}
               </div>
               
               <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                 {project.title}
               </h1>
               
               <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
                 <span className="flex items-center gap-2">
                   <Calendar className="w-4 h-4" />
                   {format(new Date(project.created_at), 'MMMM yyyy')}
                 </span>
               </div>
               
               <div className="prose prose-invert max-w-none">
                 <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                   {project.description}
                 </p>
               </div>
 
               <div className="flex gap-4 mt-8">
                 <Button size="lg" className="gap-2">
                   <ExternalLink className="w-4 h-4" />
                   View Live Site
                 </Button>
                 <Link to="/contact">
                   <Button variant="outline" size="lg">
                     Start Similar Project
                   </Button>
                 </Link>
               </div>
             </div>
           </div>
         </div>
 
         <div className="py-20" />
       </main>
       <Footer />
       <WhatsAppButton />
     </div>
   );
 };
 
 export default ProjectDetail;