 import { useEffect, useState } from 'react';
 import Header from '@/components/layout/Header';
 import Footer from '@/components/layout/Footer';
 import WhatsAppButton from '@/components/WhatsAppButton';
 import { useLanguage } from '@/contexts/LanguageContext';
 import { Calendar, User, ArrowRight } from 'lucide-react';
 import { Link } from 'react-router-dom';
 import { supabase } from '@/integrations/supabase/client';
 import type { Tables } from '@/integrations/supabase/types';
 import { format } from 'date-fns';
 
 const Blog = () => {
   const { t } = useLanguage();
   const [posts, setPosts] = useState<Tables<'blog_posts'>[]>([]);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     const fetchPosts = async () => {
       const { data } = await supabase
         .from('blog_posts')
         .select('*')
         .eq('published', true)
         .order('created_at', { ascending: false });
       setPosts(data || []);
       setLoading(false);
     };
     fetchPosts();
   }, []);
 
   return (
     <div className="min-h-screen bg-background">
       <Header />
       <main className="pt-20">
         {/* Hero */}
         <section className="py-20 md:py-32 bg-card">
           <div className="container mx-auto px-4 text-center">
             <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
               {t('nav.blog')}
             </h1>
             <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
               Insights, guides, and news from our team of e-commerce and software experts.
             </p>
           </div>
         </section>
 
         {/* Blog Posts */}
         <section className="py-20 bg-background">
           <div className="container mx-auto px-4">
             {loading ? (
               <div className="flex justify-center py-20">
                 <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
               </div>
             ) : posts.length === 0 ? (
               <div className="text-center py-20 text-muted-foreground">
                 No blog posts available yet.
               </div>
             ) : (
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               {posts.map((post) => (
                 <article
                   key={post.id}
                   className="group rounded-3xl overflow-hidden bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
                 >
                   <div className="aspect-video overflow-hidden">
                     <img
                       src={post.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'}
                       alt={post.title}
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                     />
                   </div>
                   <div className="p-6">
                     <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                       Blog
                     </span>
                     <h3 className="text-xl font-semibold text-foreground mt-4 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                       {post.title}
                     </h3>
                     <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                       {post.excerpt || ''}
                     </p>
                     <div className="flex items-center justify-between text-xs text-muted-foreground">
                       <div className="flex items-center gap-4">
                         <span className="flex items-center gap-1">
                           <Calendar className="w-3 h-3" />
                           {format(new Date(post.created_at), 'MMM d, yyyy')}
                         </span>
                         <span className="flex items-center gap-1">
                           <User className="w-3 h-3" />
                           WebTurex Team
                         </span>
                       </div>
                     </div>
                      <Link 
                        to={`/blog/${post.id}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-4 group-hover:gap-2 transition-all"
                      >
                        Read More <ArrowRight className="w-4 h-4" />
                      </Link>
                   </div>
                 </article>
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
 
 export default Blog;