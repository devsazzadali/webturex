 import { useState } from 'react';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Textarea } from '@/components/ui/textarea';
 import { toast } from 'sonner';
 import { supabase } from '@/integrations/supabase/client';
 import { X, Send, ShoppingBag } from 'lucide-react';
 import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
 } from '@/components/ui/dialog';
 
 interface OrderModalProps {
   isOpen: boolean;
   onClose: () => void;
   product: {
     id: string;
     title: string;
     price: number;
   } | null;
 }
 
 const OrderModal = ({ isOpen, onClose, product }: OrderModalProps) => {
   const [loading, setLoading] = useState(false);
   const [formData, setFormData] = useState({
     name: '',
     email: '',
     message: '',
   });
 
   const handleSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     if (!product) return;
     
     setLoading(true);
     
     const { error } = await supabase
       .from('contact_submissions')
       .insert([{
         name: formData.name,
         email: formData.email,
         subject: `Product Order: ${product.title} ($${product.price})`,
         message: formData.message || `I would like to order the "${product.title}" product.`,
       }]);
     
     if (error) {
       toast.error('Failed to submit order. Please try again.');
     } else {
       toast.success('Order submitted successfully! We will contact you shortly.');
       setFormData({ name: '', email: '', message: '' });
       onClose();
     }
     
     setLoading(false);
   };
 
   if (!product) return null;
 
   return (
     <Dialog open={isOpen} onOpenChange={onClose}>
       <DialogContent className="max-w-md">
         <DialogHeader>
           <DialogTitle className="flex items-center gap-2">
             <ShoppingBag className="w-5 h-5 text-primary" />
             Order Product
           </DialogTitle>
         </DialogHeader>
         
         <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 mb-4">
           <h3 className="font-semibold text-foreground">{product.title}</h3>
           <p className="text-2xl font-bold text-primary">${product.price}</p>
         </div>
         
         <form onSubmit={handleSubmit} className="space-y-4">
           <div>
             <label className="block text-sm font-medium mb-2">Your Name</label>
             <Input
               value={formData.name}
               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
               placeholder="John Doe"
               required
             />
           </div>
           <div>
             <label className="block text-sm font-medium mb-2">Email Address</label>
             <Input
               type="email"
               value={formData.email}
               onChange={(e) => setFormData({ ...formData, email: e.target.value })}
               placeholder="john@example.com"
               required
             />
           </div>
           <div>
             <label className="block text-sm font-medium mb-2">Additional Notes (Optional)</label>
             <Textarea
               value={formData.message}
               onChange={(e) => setFormData({ ...formData, message: e.target.value })}
               placeholder="Any specific requirements or questions..."
               rows={3}
             />
           </div>
           <div className="flex gap-2 pt-2">
             <Button type="button" variant="outline" onClick={onClose} className="flex-1">
               <X className="w-4 h-4" />
               Cancel
             </Button>
             <Button type="submit" className="flex-1" disabled={loading}>
               {loading ? 'Submitting...' : 'Submit Order'}
               <Send className="w-4 h-4" />
             </Button>
           </div>
         </form>
       </DialogContent>
     </Dialog>
   );
 };
 
 export default OrderModal;