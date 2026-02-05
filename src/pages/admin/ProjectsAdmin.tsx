 import { useState } from 'react';
 import AdminLayout from '@/components/admin/AdminLayout';
 import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
 import { supabase } from '@/integrations/supabase/client';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Textarea } from '@/components/ui/textarea';
 import { Switch } from '@/components/ui/switch';
 import { toast } from 'sonner';
 import { Plus, Pencil, Trash2, X, Save, Image } from 'lucide-react';
 import ImageUpload from '@/components/admin/ImageUpload';
 import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
 } from '@/components/ui/dialog';
 
 interface Project {
   id: string;
   title: string;
   description: string | null;
   category: string | null;
   image_url: string | null;
   featured: boolean | null;
   published: boolean | null;
   created_at: string;
 }
 
 const ProjectsAdmin = () => {
   const queryClient = useQueryClient();
   const [isOpen, setIsOpen] = useState(false);
   const [editingProject, setEditingProject] = useState<Project | null>(null);
   const [formData, setFormData] = useState({
     title: '',
     description: '',
     category: '',
     image_url: '',
     featured: false,
     published: false,
   });
 
   const { data: projects, isLoading } = useQuery({
     queryKey: ['admin-projects'],
     queryFn: async () => {
       const { data, error } = await supabase
         .from('projects')
         .select('*')
         .order('created_at', { ascending: false });
       if (error) throw error;
       return data as Project[];
     },
   });
 
   const createMutation = useMutation({
     mutationFn: async (data: typeof formData) => {
       const { error } = await supabase.from('projects').insert([data]);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-projects'] });
       toast.success('Project created successfully');
       handleClose();
     },
     onError: (error) => toast.error(error.message),
   });
 
   const updateMutation = useMutation({
     mutationFn: async ({ id, data }: { id: string; data: typeof formData }) => {
       const { error } = await supabase.from('projects').update(data).eq('id', id);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-projects'] });
       toast.success('Project updated successfully');
       handleClose();
     },
     onError: (error) => toast.error(error.message),
   });
 
   const deleteMutation = useMutation({
     mutationFn: async (id: string) => {
       const { error } = await supabase.from('projects').delete().eq('id', id);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-projects'] });
       toast.success('Project deleted successfully');
     },
     onError: (error) => toast.error(error.message),
   });
 
   const handleOpen = (project?: Project) => {
     if (project) {
       setEditingProject(project);
       setFormData({
         title: project.title,
         description: project.description || '',
         category: project.category || '',
         image_url: project.image_url || '',
         featured: project.featured || false,
         published: project.published || false,
       });
     } else {
       setEditingProject(null);
       setFormData({
         title: '',
         description: '',
         category: '',
         image_url: '',
         featured: false,
         published: false,
       });
     }
     setIsOpen(true);
   };
 
   const handleClose = () => {
     setIsOpen(false);
     setEditingProject(null);
   };
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     if (editingProject) {
       updateMutation.mutate({ id: editingProject.id, data: formData });
     } else {
       createMutation.mutate(formData);
     }
   };
 
   return (
     <AdminLayout title="Projects">
       <div className="flex justify-between items-center mb-6">
         <p className="text-muted-foreground">Manage your portfolio projects</p>
         <Button onClick={() => handleOpen()}>
           <Plus className="w-4 h-4" />
           Add Project
         </Button>
       </div>
 
       {isLoading ? (
         <div className="flex justify-center py-12">
           <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
         </div>
       ) : projects?.length === 0 ? (
         <div className="text-center py-12 bg-card rounded-2xl border border-border">
           <Image className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
           <h3 className="text-lg font-medium text-foreground mb-2">No projects yet</h3>
           <p className="text-muted-foreground mb-4">Create your first project to get started</p>
           <Button onClick={() => handleOpen()}>
             <Plus className="w-4 h-4" />
             Add Project
           </Button>
         </div>
       ) : (
         <div className="grid gap-4">
           {projects?.map((project) => (
             <div
               key={project.id}
               className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border"
             >
               {project.image_url ? (
                 <img
                   src={project.image_url}
                   alt={project.title}
                   className="w-16 h-16 rounded-lg object-cover"
                 />
               ) : (
                 <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                   <Image className="w-6 h-6 text-muted-foreground" />
                 </div>
               )}
               <div className="flex-1 min-w-0">
                 <h3 className="font-medium text-foreground truncate">{project.title}</h3>
                 <p className="text-sm text-muted-foreground">{project.category}</p>
               </div>
               <div className="flex items-center gap-4">
                 <span className={`text-xs px-2 py-1 rounded-full ${project.published ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground'}`}>
                   {project.published ? 'Published' : 'Draft'}
                 </span>
                 <Button variant="ghost" size="icon" onClick={() => handleOpen(project)}>
                   <Pencil className="w-4 h-4" />
                 </Button>
                 <Button
                   variant="ghost"
                   size="icon"
                   onClick={() => {
                     if (confirm('Are you sure you want to delete this project?')) {
                       deleteMutation.mutate(project.id);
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
         <DialogContent className="max-w-lg">
           <DialogHeader>
             <DialogTitle>{editingProject ? 'Edit Project' : 'Add Project'}</DialogTitle>
           </DialogHeader>
           <form onSubmit={handleSubmit} className="space-y-4">
             <div>
               <label className="block text-sm font-medium mb-2">Title</label>
               <Input
                 value={formData.title}
                 onChange={(e) => setFormData({ ...formData, title: e.target.value })}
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
             <div>
               <label className="block text-sm font-medium mb-2">Description</label>
               <Textarea
                 value={formData.description}
                 onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                 rows={3}
               />
             </div>
             <div>
              <label className="block text-sm font-medium mb-2">Image</label>
              <ImageUpload
                value={formData.image_url}
                onChange={(url) => setFormData({ ...formData, image_url: url })}
                folder="projects"
               />
             </div>
             <div className="flex items-center justify-between">
               <label className="text-sm font-medium">Featured</label>
               <Switch
                 checked={formData.featured}
                 onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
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
                 {editingProject ? 'Update' : 'Create'}
               </Button>
             </div>
           </form>
         </DialogContent>
       </Dialog>
     </AdminLayout>
   );
 };
 
 export default ProjectsAdmin;