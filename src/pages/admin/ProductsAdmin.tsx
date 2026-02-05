 import { useState } from 'react';
 import AdminLayout from '@/components/admin/AdminLayout';
 import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
 import { supabase } from '@/integrations/supabase/client';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Textarea } from '@/components/ui/textarea';
 import { Switch } from '@/components/ui/switch';
 import { toast } from 'sonner';
 import { Plus, Pencil, Trash2, X, Save, ShoppingBag } from 'lucide-react';
 import ImageUpload from '@/components/admin/ImageUpload';
 import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
 } from '@/components/ui/dialog';
 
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
   featured: boolean | null;
   published: boolean | null;
   created_at: string;
 }
 
 const ProductsAdmin = () => {
   const queryClient = useQueryClient();
   const [isOpen, setIsOpen] = useState(false);
   const [editingProduct, setEditingProduct] = useState<Product | null>(null);
   const [formData, setFormData] = useState({
     title: '',
     title_bn: '',
     description: '',
     description_bn: '',
     price: 0,
     category: '',
     rating: 5.0,
     features: '',
     image_url: '',
     demo_url: '',
     featured: false,
     published: false,
   });
 
   const { data: products, isLoading } = useQuery({
     queryKey: ['admin-products'],
     queryFn: async () => {
       const { data, error } = await supabase
         .from('products')
         .select('*')
         .order('created_at', { ascending: false });
       if (error) throw error;
       return data.map(p => ({
         ...p,
         features: Array.isArray(p.features) ? p.features as string[] : []
       })) as Product[];
     },
   });
 
   const createMutation = useMutation({
     mutationFn: async (data: typeof formData) => {
       const { error } = await supabase.from('products').insert([{
         ...data,
         features: data.features.split('\n').filter(f => f.trim()),
       }]);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-products'] });
       toast.success('Product created successfully');
       handleClose();
     },
     onError: (error) => toast.error(error.message),
   });
 
   const updateMutation = useMutation({
     mutationFn: async ({ id, data }: { id: string; data: typeof formData }) => {
       const { error } = await supabase.from('products').update({
         ...data,
         features: data.features.split('\n').filter(f => f.trim()),
       }).eq('id', id);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-products'] });
       toast.success('Product updated successfully');
       handleClose();
     },
     onError: (error) => toast.error(error.message),
   });
 
   const deleteMutation = useMutation({
     mutationFn: async (id: string) => {
       const { error } = await supabase.from('products').delete().eq('id', id);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-products'] });
       toast.success('Product deleted successfully');
     },
     onError: (error) => toast.error(error.message),
   });
 
   const handleOpen = (product?: Product) => {
     if (product) {
       setEditingProduct(product);
       setFormData({
         title: product.title,
         title_bn: product.title_bn || '',
         description: product.description || '',
         description_bn: product.description_bn || '',
         price: product.price,
         category: product.category || '',
         rating: product.rating || 5.0,
         features: product.features?.join('\n') || '',
         image_url: product.image_url || '',
         demo_url: product.demo_url || '',
         featured: product.featured || false,
         published: product.published || false,
       });
     } else {
       setEditingProduct(null);
       setFormData({
         title: '',
         title_bn: '',
         description: '',
         description_bn: '',
         price: 0,
         category: '',
         rating: 5.0,
         features: '',
         image_url: '',
         demo_url: '',
         featured: false,
         published: false,
       });
     }
     setIsOpen(true);
   };
 
   const handleClose = () => {
     setIsOpen(false);
     setEditingProduct(null);
   };
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     if (editingProduct) {
       updateMutation.mutate({ id: editingProduct.id, data: formData });
     } else {
       createMutation.mutate(formData);
     }
   };
 
   return (
     <AdminLayout title="Products">
       <div className="flex justify-between items-center mb-6">
         <p className="text-muted-foreground">Manage your ready-made products</p>
         <Button onClick={() => handleOpen()}>
           <Plus className="w-4 h-4" />
           Add Product
         </Button>
       </div>
 
       {isLoading ? (
         <div className="flex justify-center py-12">
           <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
         </div>
       ) : products?.length === 0 ? (
         <div className="text-center py-12 bg-card rounded-2xl border border-border">
           <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
           <h3 className="text-lg font-medium text-foreground mb-2">No products yet</h3>
           <p className="text-muted-foreground mb-4">Create your first product to get started</p>
           <Button onClick={() => handleOpen()}>
             <Plus className="w-4 h-4" />
             Add Product
           </Button>
         </div>
       ) : (
         <div className="grid gap-4">
           {products?.map((product) => (
             <div
               key={product.id}
               className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border"
             >
               {product.image_url ? (
                 <img
                   src={product.image_url}
                   alt={product.title}
                   className="w-16 h-16 rounded-lg object-cover"
                 />
               ) : (
                 <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                   <ShoppingBag className="w-6 h-6 text-muted-foreground" />
                 </div>
               )}
               <div className="flex-1 min-w-0">
                 <h3 className="font-medium text-foreground truncate">{product.title}</h3>
                 <p className="text-sm text-muted-foreground">{product.category} • ${product.price}</p>
               </div>
               <div className="flex items-center gap-4">
                 <span className={`text-xs px-2 py-1 rounded-full ${product.published ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground'}`}>
                   {product.published ? 'Published' : 'Draft'}
                 </span>
                 <Button variant="ghost" size="icon" onClick={() => handleOpen(product)}>
                   <Pencil className="w-4 h-4" />
                 </Button>
                 <Button
                   variant="ghost"
                   size="icon"
                   onClick={() => {
                     if (confirm('Are you sure you want to delete this product?')) {
                       deleteMutation.mutate(product.id);
                     }
                   }}
                 >
                   <Trash2 className="w-4 h-4 text-destructive" />
                 </Button>
               </div>
             </div>
           ))}
         </div>
       )}
 
       <Dialog open={isOpen} onOpenChange={setIsOpen}>
         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
           <DialogHeader>
             <DialogTitle>{editingProduct ? 'Edit Product' : 'Add Product'}</DialogTitle>
           </DialogHeader>
           <form onSubmit={handleSubmit} className="space-y-4">
             <div className="grid md:grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-medium mb-2">Title (English)</label>
                 <Input
                   value={formData.title}
                   onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                   required
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium mb-2">Title (Bangla)</label>
                 <Input
                   value={formData.title_bn}
                   onChange={(e) => setFormData({ ...formData, title_bn: e.target.value })}
                 />
               </div>
             </div>
             <div className="grid md:grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-medium mb-2">Price ($)</label>
                 <Input
                   type="number"
                   step="0.01"
                   value={formData.price}
                   onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                   required
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium mb-2">Category</label>
                 <Input
                   value={formData.category}
                   onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                   placeholder="e.g., E-commerce, SaaS"
                 />
               </div>
             </div>
             <div>
               <label className="block text-sm font-medium mb-2">Description (English)</label>
               <Textarea
                 value={formData.description}
                 onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                 rows={2}
               />
             </div>
             <div>
               <label className="block text-sm font-medium mb-2">Description (Bangla)</label>
               <Textarea
                 value={formData.description_bn}
                 onChange={(e) => setFormData({ ...formData, description_bn: e.target.value })}
                 rows={2}
               />
             </div>
             <div>
               <label className="block text-sm font-medium mb-2">Features (one per line)</label>
               <Textarea
                 value={formData.features}
                 onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                 rows={4}
                 placeholder="Responsive design&#10;Payment integration&#10;Admin panel"
               />
             </div>
             <div>
               <label className="block text-sm font-medium mb-2">Image</label>
               <ImageUpload
                 value={formData.image_url}
                 onChange={(url) => setFormData({ ...formData, image_url: url })}
                 folder="products"
               />
             </div>
             <div>
               <label className="block text-sm font-medium mb-2">Demo URL</label>
               <Input
                 value={formData.demo_url}
                 onChange={(e) => setFormData({ ...formData, demo_url: e.target.value })}
                 placeholder="https://demo.example.com"
               />
             </div>
             <div className="grid md:grid-cols-2 gap-4">
               <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                 <label className="text-sm font-medium">Featured</label>
                 <Switch
                   checked={formData.featured}
                   onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                 />
               </div>
               <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                 <label className="text-sm font-medium">Published</label>
                 <Switch
                   checked={formData.published}
                   onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
                 />
               </div>
             </div>
             <div className="flex gap-2 pt-4">
               <Button type="button" variant="outline" onClick={handleClose} className="flex-1">
                 <X className="w-4 h-4" />
                 Cancel
               </Button>
               <Button type="submit" className="flex-1" disabled={createMutation.isPending || updateMutation.isPending}>
                 <Save className="w-4 h-4" />
                 {editingProduct ? 'Update' : 'Create'}
               </Button>
             </div>
           </form>
         </DialogContent>
       </Dialog>
     </AdminLayout>
   );
 };
 
 export default ProductsAdmin;