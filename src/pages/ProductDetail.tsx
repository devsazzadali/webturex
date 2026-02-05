 import { useEffect, useState } from 'react';
 import { useParams, Link } from 'react-router-dom';
 import Header from '@/components/layout/Header';
 import Footer from '@/components/layout/Footer';
 import WhatsAppButton from '@/components/WhatsAppButton';
 import { supabase } from '@/integrations/supabase/client';
 import { ArrowLeft, Star, Check, ExternalLink, ShoppingBag } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 import { useLanguage } from '@/contexts/LanguageContext';
import OrderModal from '@/components/OrderModal';
 
 interface Product {
   id: string;
   title: string;
   title_bn: string | null;
   description: string | null;
   description_bn: string | null;
   price: number;
   category: string | null;
   rating: number | null;
   features: string[] | null;
   image_url: string | null;
   demo_url: string | null;
   published: boolean | null;
   featured: boolean | null;
 }
 
 const ProductDetail = () => {
   const { id } = useParams();
   const { language } = useLanguage();
   const [product, setProduct] = useState<Product | null>(null);
   const [loading, setLoading] = useState(true);
  const [showOrder, setShowOrder] = useState(false);
 
   useEffect(() => {
     const fetchProduct = async () => {
       if (!id) return;
       const { data } = await supabase
         .from('products')
         .select('*')
         .eq('id', id)
         .eq('published', true)
         .maybeSingle();
       if (data) {
         setProduct({
           ...data,
           features: Array.isArray(data.features) ? data.features as string[] : []
         });
       }
       setLoading(false);
     };
     fetchProduct();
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
 
   if (!product) {
     return (
       <div className="min-h-screen bg-background">
         <Header />
         <main className="pt-20">
           <div className="container mx-auto px-4 py-20 text-center">
             <h1 className="text-3xl font-bold text-foreground mb-4">Product Not Found</h1>
             <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
             <Link to="/products">
               <Button>
                 <ArrowLeft className="w-4 h-4 mr-2" />
                 Back to Products
               </Button>
             </Link>
           </div>
         </main>
         <Footer />
       </div>
     );
   }
 
   const title = language === 'bn' && product.title_bn ? product.title_bn : product.title;
   const description = language === 'bn' && product.description_bn ? product.description_bn : product.description;
 
   return (
     <div className="min-h-screen bg-background">
       <Header />
       <main className="pt-20">
         <div className="container mx-auto px-4 py-12">
           <Link to="/products" className="inline-flex items-center gap-2 text-primary hover:underline mb-8">
             <ArrowLeft className="w-4 h-4" />
             Back to Products
           </Link>
 
           <div className="grid lg:grid-cols-2 gap-12">
             {/* Image */}
             <div className="relative rounded-3xl overflow-hidden aspect-video lg:aspect-square bg-card border border-border">
               <img
                 src={product.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'}
                 alt={title}
                 className="w-full h-full object-cover"
               />
               {product.featured && (
                 <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                   Featured
                 </div>
               )}
             </div>
 
             {/* Details */}
             <div className="flex flex-col">
               <div className="flex items-center gap-3 mb-4">
                 <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                   {product.category}
                 </span>
                 <div className="flex items-center gap-1 text-sm text-muted-foreground">
                   <Star className="w-4 h-4 fill-primary text-primary" />
                   {product.rating}
                 </div>
               </div>
 
               <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                 {title}
               </h1>
 
               <p className="text-lg text-muted-foreground mb-8">
                 {description}
               </p>
 
               <div className="text-4xl font-bold text-primary mb-8">
                 ${product.price}
               </div>
 
               {/* Features */}
               <div className="bg-card rounded-2xl p-6 border border-border mb-8">
                 <h3 className="text-lg font-semibold text-foreground mb-4">What's Included</h3>
                 <ul className="space-y-3">
                   {product.features?.map((feature, idx) => (
                     <li key={idx} className="flex items-center gap-3 text-muted-foreground">
                       <Check className="w-5 h-5 text-primary flex-shrink-0" />
                       {feature}
                     </li>
                   ))}
                 </ul>
               </div>
 
               {/* Actions */}
               <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <Button 
                  size="lg" 
                  className="flex-1 gap-2"
                  onClick={() => setShowOrder(true)}
                >
                   <ShoppingBag className="w-5 h-5" />
                   Buy Now
                 </Button>
                 {product.demo_url && (
                   <a href={product.demo_url} target="_blank" rel="noopener noreferrer">
                     <Button variant="outline" size="lg" className="w-full gap-2">
                       <ExternalLink className="w-5 h-5" />
                       Live Preview
                     </Button>
                   </a>
                 )}
               </div>
             </div>
           </div>
         </div>
       </main>
       <Footer />
       <WhatsAppButton />
      {product && (
        <OrderModal 
          isOpen={showOrder} 
          onClose={() => setShowOrder(false)} 
          product={{ id: product.id, title, price: product.price }} 
        />
      )}
     </div>
   );
 };
 
 export default ProductDetail;