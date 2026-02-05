 import { useEffect, useState } from 'react';
 import { useParams, Link } from 'react-router-dom';
 import Header from '@/components/layout/Header';
 import Footer from '@/components/layout/Footer';
 import WhatsAppButton from '@/components/WhatsAppButton';
 import { supabase } from '@/integrations/supabase/client';
 import type { Tables } from '@/integrations/supabase/types';
 import { format } from 'date-fns';
 import { Calendar, User, ArrowLeft, Clock } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 
 const BlogPost = () => {
   const { id } = useParams();
   const [post, setPost] = useState<Tables<'blog_posts'> | null>(null);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     const fetchPost = async () => {
       if (!id) return;
       const { data } = await supabase
         .from('blog_posts')
         .select('*')
         .eq('id', id)
         .eq('published', true)
         .maybeSingle();
       setPost(data);
       setLoading(false);
     };
     fetchPost();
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
 
   if (!post) {
     return (
       <div className="min-h-screen bg-background">
         <Header />
         <main className="pt-20">
           <div className="container mx-auto px-4 py-20 text-center">
             <h1 className="text-3xl font-bold text-foreground mb-4">Post Not Found</h1>
             <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
             <Link to="/blog">
               <Button>
                 <ArrowLeft className="w-4 h-4 mr-2" />
                 Back to Blog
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
         <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
           <img
             src={post.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80'}
             alt={post.title}
             className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
         </div>
 
         {/* Content */}
         <article className="container mx-auto px-4 -mt-32 relative z-10">
           <div className="max-w-3xl mx-auto">
             <Link to="/blog" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
               <ArrowLeft className="w-4 h-4" />
               Back to Blog
             </Link>
             
             <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border">
               <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                 Blog
               </span>
               
               <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-6 mb-6">
                 {post.title}
               </h1>
               
               <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
                 <span className="flex items-center gap-2">
                   <Calendar className="w-4 h-4" />
                   {format(new Date(post.created_at), 'MMMM d, yyyy')}
                 </span>
                 <span className="flex items-center gap-2">
                   <User className="w-4 h-4" />
                   WebTurex Team
                 </span>
                 <span className="flex items-center gap-2">
                   <Clock className="w-4 h-4" />
                   5 min read
                 </span>
               </div>
               
               {post.excerpt && (
                 <p className="text-xl text-muted-foreground mb-8 font-medium">
                   {post.excerpt}
                 </p>
               )}
               
               <div className="prose prose-invert max-w-none text-foreground">
                 {post.content?.split('\n').map((paragraph, idx) => (
                   <p key={idx} className="mb-4 text-muted-foreground leading-relaxed">
                     {paragraph}
                   </p>
                 ))}
               </div>
             </div>
           </div>
         </article>
 
         <div className="py-20" />
       </main>
       <Footer />
       <WhatsAppButton />
     </div>
   );
 };
 
 export default BlogPost;