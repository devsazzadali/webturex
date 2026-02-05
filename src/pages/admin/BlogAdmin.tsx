 import { useState } from 'react';
 import AdminLayout from '@/components/admin/AdminLayout';
 import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
 import { supabase } from '@/integrations/supabase/client';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Textarea } from '@/components/ui/textarea';
 import { Switch } from '@/components/ui/switch';
 import { toast } from 'sonner';
 import { Plus, Pencil, Trash2, X, Save, FileText } from 'lucide-react';
 import { useAuth } from '@/hooks/useAuth';
 import ImageUpload from '@/components/admin/ImageUpload';
 import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
 } from '@/components/ui/dialog';
 
 interface BlogPost {
   id: string;
   title: string;
   content: string | null;
   excerpt: string | null;
   image_url: string | null;
   author_id: string | null;
   published: boolean | null;
   created_at: string;
 }
 
 const BlogAdmin = () => {
   const { user } = useAuth();
   const queryClient = useQueryClient();
   const [isOpen, setIsOpen] = useState(false);
   const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
   const [formData, setFormData] = useState({
     title: '',
     content: '',
     excerpt: '',
     image_url: '',
     published: false,
   });
 
   const { data: posts, isLoading } = useQuery({
     queryKey: ['admin-blog-posts'],
     queryFn: async () => {
       const { data, error } = await supabase
         .from('blog_posts')
         .select('*')
         .order('created_at', { ascending: false });
       if (error) throw error;
       return data as BlogPost[];
     },
   });
 
   const createMutation = useMutation({
     mutationFn: async (data: typeof formData) => {
       const { error } = await supabase.from('blog_posts').insert([{ ...data, author_id: user?.id }]);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-blog-posts'] });
       toast.success('Blog post created successfully');
       handleClose();
     },
     onError: (error) => toast.error(error.message),
   });
 
   const updateMutation = useMutation({
     mutationFn: async ({ id, data }: { id: string; data: typeof formData }) => {
       const { error } = await supabase.from('blog_posts').update(data).eq('id', id);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-blog-posts'] });
       toast.success('Blog post updated successfully');
       handleClose();
     },
     onError: (error) => toast.error(error.message),
   });
 
   const deleteMutation = useMutation({
     mutationFn: async (id: string) => {
       const { error } = await supabase.from('blog_posts').delete().eq('id', id);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-blog-posts'] });
       toast.success('Blog post deleted successfully');
     },
     onError: (error) => toast.error(error.message),
   });
 
   const handleOpen = (post?: BlogPost) => {
     if (post) {
       setEditingPost(post);
       setFormData({
         title: post.title,
         content: post.content || '',
         excerpt: post.excerpt || '',
         image_url: post.image_url || '',
         published: post.published || false,
       });
     } else {
       setEditingPost(null);
       setFormData({
         title: '',
         content: '',
         excerpt: '',
         image_url: '',
         published: false,
       });
     }
     setIsOpen(true);
   };
 
   const handleClose = () => {
     setIsOpen(false);
     setEditingPost(null);
   };
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     if (editingPost) {
       updateMutation.mutate({ id: editingPost.id, data: formData });
     } else {
       createMutation.mutate(formData);
     }
   };
 
   return (
     <AdminLayout title="Blog Posts">
       <div className="flex justify-between items-center mb-6">
         <p className="text-muted-foreground">Manage your blog posts</p>
         <Button onClick={() => handleOpen()}>
           <Plus className="w-4 h-4" />
           Add Post
         </Button>
       </div>
 
       {isLoading ? (
         <div className="flex justify-center py-12">
           <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
         </div>
       ) : posts?.length === 0 ? (
         <div className="text-center py-12 bg-card rounded-2xl border border-border">
           <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
           <h3 className="text-lg font-medium text-foreground mb-2">No blog posts yet</h3>
           <p className="text-muted-foreground mb-4">Write your first blog post</p>
           <Button onClick={() => handleOpen()}>
             <Plus className="w-4 h-4" />
             Add Post
           </Button>
         </div>
       ) : (
         <div className="grid gap-4">
           {posts?.map((post) => (
             <div
               key={post.id}
               className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border"
             >
               {post.image_url ? (
                 <img
                   src={post.image_url}
                   alt={post.title}
                   className="w-16 h-16 rounded-lg object-cover"
                 />
               ) : (
                 <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                   <FileText className="w-6 h-6 text-muted-foreground" />
                 </div>
               )}
               <div className="flex-1 min-w-0">
                 <h3 className="font-medium text-foreground truncate">{post.title}</h3>
                 <p className="text-sm text-muted-foreground truncate">{post.excerpt}</p>
               </div>
               <div className="flex items-center gap-4">
                 <span className={`text-xs px-2 py-1 rounded-full ${post.published ? 'bg-green-500/10 text-green-500' : 'bg-muted text-muted-foreground'}`}>
                   {post.published ? 'Published' : 'Draft'}
                 </span>
                 <Button variant="ghost" size="icon" onClick={() => handleOpen(post)}>
                   <Pencil className="w-4 h-4" />
                 </Button>
                 <Button
                   variant="ghost"
                   size="icon"
                   onClick={() => {
                     if (confirm('Are you sure you want to delete this post?')) {
                       deleteMutation.mutate(post.id);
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
             <DialogTitle>{editingPost ? 'Edit Post' : 'Add Post'}</DialogTitle>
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
               <label className="block text-sm font-medium mb-2">Excerpt</label>
               <Textarea
                 value={formData.excerpt}
                 onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                 rows={2}
                 placeholder="Short description for preview..."
               />
             </div>
             <div>
               <label className="block text-sm font-medium mb-2">Content</label>
               <Textarea
                 value={formData.content}
                 onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                 rows={10}
                 placeholder="Write your blog post content..."
               />
             </div>
             <div>
              <label className="block text-sm font-medium mb-2">Featured Image</label>
              <ImageUpload
                value={formData.image_url}
                onChange={(url) => setFormData({ ...formData, image_url: url })}
                folder="blog"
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
                 {editingPost ? 'Update' : 'Create'}
               </Button>
             </div>
           </form>
         </DialogContent>
       </Dialog>
     </AdminLayout>
   );
 };
 
 export default BlogAdmin;