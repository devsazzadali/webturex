 import { useEffect, useState } from 'react';
 import { Link } from 'react-router-dom';
 import { supabase } from '@/integrations/supabase/client';
 import { ArrowRight, Star, ShoppingBag } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 import { useLanguage } from '@/contexts/LanguageContext';
 
 interface Product {
   id: string;
   title: string;
   title_bn: string | null;
   price: number;
   category: string | null;
   rating: number | null;
   image_url: string | null;
   featured: boolean | null;
 }
 
 const FeaturedProductsSection = () => {
   const { language } = useLanguage();
   const [products, setProducts] = useState<Product[]>([]);
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     const fetchProducts = async () => {
       const { data } = await supabase
         .from('products')
         .select('id, title, title_bn, price, category, rating, image_url, featured')
         .eq('published', true)
         .eq('featured', true)
         .order('created_at', { ascending: false })
         .limit(4);
       setProducts(data || []);
       setLoading(false);
     };
     fetchProducts();
   }, []);
 
   if (loading || products.length === 0) return null;
 
   return (
     <section className="py-20 md:py-32 bg-background">
       <div className="container mx-auto px-4">
         {/* Header */}
         <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
           <div>
             <span className="text-primary font-medium mb-2 block">Ready-Made Solutions</span>
             <h2 className="text-3xl md:text-4xl font-bold text-foreground">
               Featured Products
             </h2>
           </div>
           <Link to="/products" className="mt-4 md:mt-0">
             <Button variant="outline" className="gap-2">
               View All Products
               <ArrowRight className="w-4 h-4" />
             </Button>
           </Link>
         </div>
 
         {/* Products Grid */}
         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
           {products.map((product) => (
             <Link
               key={product.id}
               to={`/products/${product.id}`}
               className="group rounded-3xl overflow-hidden bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
             >
               <div className="aspect-[4/3] overflow-hidden relative">
                 <img
                   src={product.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'}
                   alt={language === 'bn' && product.title_bn ? product.title_bn : product.title}
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                 />
                 {product.featured && (
                   <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                     Popular
                   </div>
                 )}
               </div>
               <div className="p-5">
                 <div className="flex items-center justify-between mb-2">
                   <span className="text-xs font-medium text-primary">
                     {product.category}
                   </span>
                   <div className="flex items-center gap-1 text-xs text-muted-foreground">
                     <Star className="w-3 h-3 fill-primary text-primary" />
                     {product.rating}
                   </div>
                 </div>
                 <h3 className="font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                   {language === 'bn' && product.title_bn ? product.title_bn : product.title}
                 </h3>
                 <div className="flex items-center justify-between">
                   <span className="text-xl font-bold text-primary">${product.price}</span>
                   <Button size="sm" variant="ghost" className="gap-1 text-xs">
                     <ShoppingBag className="w-3 h-3" />
                     View
                   </Button>
                 </div>
               </div>
             </Link>
           ))}
         </div>
       </div>
     </section>
   );
 };
 
 export default FeaturedProductsSection;