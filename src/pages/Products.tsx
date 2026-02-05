import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Eye, Star } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import OrderModal from '@/components/OrderModal';
 
interface Product {
  id: string;
  title: string;
  title_bn: string | null;
  description: string | null;
  price: number;
  category: string | null;
  rating: number | null;
  features: string[] | null;
  image_url: string | null;
}
 
 const Products = () => {
   const { t } = useLanguage();
  const { language } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [orderProduct, setOrderProduct] = useState<{ id: string; title: string; price: number } | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('published', true)
        .order('featured', { ascending: false });
      if (data) {
        setProducts(data.map(p => ({
          ...p,
          features: Array.isArray(p.features) ? p.features as string[] : []
        })));
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);
 
   return (
     <div className="min-h-screen bg-background">
       <Header />
       <main className="pt-20">
         {/* Hero */}
         <section className="py-20 md:py-32 bg-card">
           <div className="container mx-auto px-4 text-center">
             <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
               {t('nav.products')}
             </h1>
             <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
               Ready-made solutions to launch your business quickly and affordably.
             </p>
           </div>
         </section>
 
         {/* Products Grid */}
         <section className="py-20 bg-background">
           <div className="container mx-auto px-4">
              {loading ? (
                <div className="flex justify-center py-20">
                  <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                  No products available yet.
                </div>
              ) : (
             <div className="grid md:grid-cols-2 gap-8">
                {products.map((product) => (
                 <div
                    key={product.id}
                   className="group flex flex-col md:flex-row rounded-3xl overflow-hidden bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
                 >
                   <div className="md:w-2/5 aspect-video md:aspect-auto overflow-hidden">
                     <img
                        src={product.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'}
                        alt={language === 'bn' && product.title_bn ? product.title_bn : product.title}
                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                     />
                   </div>
                   <div className="flex-1 p-6 flex flex-col">
                     <div className="flex items-center justify-between mb-2">
                       <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                         {product.category}
                       </span>
                       <div className="flex items-center gap-1 text-sm text-muted-foreground">
                         <Star className="w-4 h-4 fill-primary text-primary" />
                         {product.rating}
                       </div>
                     </div>
                     <h3 className="text-xl font-semibold text-foreground mb-2">
                        {language === 'bn' && product.title_bn ? product.title_bn : product.title}
                     </h3>
                     <ul className="flex-1 space-y-1 mb-4">
                        {product.features?.slice(0, 4).map((feature, idx) => (
                         <li key={idx} className="text-sm text-muted-foreground">
                           • {feature}
                         </li>
                       ))}
                     </ul>
                     <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">${product.price}</span>
                       <div className="flex gap-2">
                          <Link to={`/products/${product.id}`}>
                          <Button variant="outline" size="sm" className="gap-1">
                           <Eye className="w-4 h-4" />
                           Preview
                         </Button>
                          </Link>
                          <Button 
                            size="sm" 
                            className="gap-1"
                            onClick={() => setOrderProduct({
                              id: product.id,
                              title: language === 'bn' && product.title_bn ? product.title_bn : product.title,
                              price: product.price,
                            })}
                          >
                           <ShoppingBag className="w-4 h-4" />
                           Buy Now
                         </Button>
                       </div>
                     </div>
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
        <OrderModal 
          isOpen={!!orderProduct} 
          onClose={() => setOrderProduct(null)} 
          product={orderProduct} 
        />
     </div>
   );
 };
 
 export default Products;