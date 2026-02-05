 import { useState } from 'react';
 import AdminLayout from '@/components/admin/AdminLayout';
 import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
 import { supabase } from '@/integrations/supabase/client';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Textarea } from '@/components/ui/textarea';
 import { Switch } from '@/components/ui/switch';
 import { toast } from 'sonner';
 import { Plus, Pencil, Trash2, X, Save, Wrench, GripVertical } from 'lucide-react';
 import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
 } from '@/components/ui/dialog';
 
 interface Service {
   id: string;
   title: string;
   title_bn: string | null;
   description: string | null;
   description_bn: string | null;
   icon: string | null;
   features: string[] | null;
   sort_order: number | null;
   published: boolean | null;
   created_at: string;
 }
 
 const ServicesAdmin = () => {
   const queryClient = useQueryClient();
   const [isOpen, setIsOpen] = useState(false);
   const [editingService, setEditingService] = useState<Service | null>(null);
   const [formData, setFormData] = useState({
     title: '',
     title_bn: '',
     description: '',
     description_bn: '',
     icon: '',
     features: '',
     sort_order: 0,
     published: true,
   });
 
   const { data: services, isLoading } = useQuery({
     queryKey: ['admin-services'],
     queryFn: async () => {
       const { data, error } = await supabase
         .from('services')
         .select('*')
         .order('sort_order', { ascending: true });
       if (error) throw error;
       return data as Service[];
     },
   });
 
   const createMutation = useMutation({
     mutationFn: async (data: typeof formData) => {
       const features = data.features.split('\n').filter(f => f.trim());
       const { error } = await supabase.from('services').insert([{
         ...data,
         features,
       }]);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-services'] });
       toast.success('Service created successfully');
       handleClose();
     },
     onError: (error) => toast.error(error.message),
   });
 
   const updateMutation = useMutation({
     mutationFn: async ({ id, data }: { id: string; data: typeof formData }) => {
       const features = data.features.split('\n').filter(f => f.trim());
       const { error } = await supabase.from('services').update({
         ...data,
         features,
       }).eq('id', id);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-services'] });
       toast.success('Service updated successfully');
       handleClose();
     },
     onError: (error) => toast.error(error.message),
   });
 
   const deleteMutation = useMutation({
     mutationFn: async (id: string) => {
       const { error } = await supabase.from('services').delete().eq('id', id);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-services'] });
       toast.success('Service deleted successfully');
     },
     onError: (error) => toast.error(error.message),
   });
 
   const handleOpen = (service?: Service) => {
     if (service) {
       setEditingService(service);
       setFormData({
         title: service.title,
         title_bn: service.title_bn || '',
         description: service.description || '',
         description_bn: service.description_bn || '',
         icon: service.icon || '',
         features: Array.isArray(service.features) ? service.features.join('\n') : '',
         sort_order: service.sort_order || 0,
         published: service.published ?? true,
       });
     } else {
       setEditingService(null);
       setFormData({
         title: '',
         title_bn: '',
         description: '',
         description_bn: '',
         icon: '',
         features: '',
         sort_order: 0,
         published: true,
       });
     }
     setIsOpen(true);
   };
 
   const handleClose = () => {
     setIsOpen(false);
     setEditingService(null);
   };
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     if (editingService) {
       updateMutation.mutate({ id: editingService.id, data: formData });
     } else {
       createMutation.mutate(formData);
     }
   };
 
   return (
     <AdminLayout title="Services">
       <div className="flex justify-between items-center mb-6">
         <p className="text-muted-foreground">Manage your services</p>
         <Button onClick={() => handleOpen()}>
           <Plus className="w-4 h-4" />
           Add Service
         </Button>
       </div>
 
       {isLoading ? (
         <div className="flex justify-center py-12">
           <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
         </div>
       ) : services?.length === 0 ? (
         <div className="text-center py-12 bg-card rounded-2xl border border-border">
           <Wrench className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
           <h3 className="text-lg font-medium text-foreground mb-2">No services yet</h3>
           <p className="text-muted-foreground mb-4">Add your first service</p>
           <Button onClick={() => handleOpen()}>
             <Plus className="w-4 h-4" />
             Add Service
           </Button>
         </div>
       ) : (
         <div className="grid gap-4">
           {services?.map((service) => (
             <div
               key={service.id}
               className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border"
             >
               <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
               <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                 <Wrench className="w-6 h-6 text-primary" />
               </div>
               <div className="flex-1 min-w-0">
                 <h3 className="font-medium text-foreground truncate">{service.title}</h3>
                 <p className="text-sm text-muted-foreground truncate">{service.description}</p>
               </div>
               <div className="flex items-center gap-4">
                 <span className="text-xs text-muted-foreground">Order: {service.sort_order}</span>
                 <span className={`text-xs px-2 py-1 rounded-full ${service.published ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground'}`}>
                   {service.published ? 'Published' : 'Draft'}
                 </span>
                 <Button variant="ghost" size="icon" onClick={() => handleOpen(service)}>
                   <Pencil className="w-4 h-4" />
                 </Button>
                 <Button
                   variant="ghost"
                   size="icon"
                   onClick={() => {
                     if (confirm('Are you sure you want to delete this service?')) {
                       deleteMutation.mutate(service.id);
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
             <DialogTitle>{editingService ? 'Edit Service' : 'Add Service'}</DialogTitle>
           </DialogHeader>
           <form onSubmit={handleSubmit} className="space-y-4">
             <div className="grid grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-medium mb-2">Title (English)</label>
                 <Input
                   value={formData.title}
                   onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                   required
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium mb-2">Title (বাংলা)</label>
                 <Input
                   value={formData.title_bn}
                   onChange={(e) => setFormData({ ...formData, title_bn: e.target.value })}
                 />
               </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-medium mb-2">Description (English)</label>
                 <Textarea
                   value={formData.description}
                   onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                   rows={3}
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium mb-2">Description (বাংলা)</label>
                 <Textarea
                   value={formData.description_bn}
                   onChange={(e) => setFormData({ ...formData, description_bn: e.target.value })}
                   rows={3}
                 />
               </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-medium mb-2">Icon Name</label>
                 <Input
                   value={formData.icon}
                   onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                   placeholder="e.g., ShoppingCart"
                 />
               </div>
               <div>
                 <label className="block text-sm font-medium mb-2">Sort Order</label>
                 <Input
                   type="number"
                   value={formData.sort_order}
                   onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
                 />
               </div>
             </div>
             <div>
               <label className="block text-sm font-medium mb-2">Features (one per line)</label>
               <Textarea
                 value={formData.features}
                 onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                 rows={4}
                 placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
               />
             </div>
             <div className="flex items-center justify-between">
               <label className="text-sm font-medium">Published</label>
               <Switch
                 checked={formData.published}
                 onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
               />
             </div>
             <div className="flex gap-2 pt-4">
               <Button type="button" variant="outline" onClick={handleClose} className="flex-1">
                 <X className="w-4 h-4" />
                 Cancel
               </Button>
               <Button type="submit" className="flex-1" disabled={createMutation.isPending || updateMutation.isPending}>
                 <Save className="w-4 h-4" />
                 {editingService ? 'Update' : 'Create'}
               </Button>
             </div>
           </form>
         </DialogContent>
       </Dialog>
     </AdminLayout>
   );
 };
 
 export default ServicesAdmin;