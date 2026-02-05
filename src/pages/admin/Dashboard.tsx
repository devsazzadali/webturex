 import AdminLayout from '@/components/admin/AdminLayout';
 import { useQuery } from '@tanstack/react-query';
 import { supabase } from '@/integrations/supabase/client';
 import { FolderKanban, FileText, Wrench, Mail, TrendingUp } from 'lucide-react';
 
 const Dashboard = () => {
   const { data: stats } = useQuery({
     queryKey: ['admin-stats'],
     queryFn: async () => {
       const [projects, posts, services, contacts] = await Promise.all([
         supabase.from('projects').select('id', { count: 'exact', head: true }),
         supabase.from('blog_posts').select('id', { count: 'exact', head: true }),
         supabase.from('services').select('id', { count: 'exact', head: true }),
         supabase.from('contact_submissions').select('id', { count: 'exact', head: true }),
       ]);
       return {
         projects: projects.count || 0,
         posts: posts.count || 0,
         services: services.count || 0,
         contacts: contacts.count || 0,
       };
     },
   });
 
   const { data: unreadContacts } = useQuery({
     queryKey: ['unread-contacts'],
     queryFn: async () => {
       const { count } = await supabase
         .from('contact_submissions')
         .select('id', { count: 'exact', head: true })
         .eq('read', false);
       return count || 0;
     },
   });
 
   const statCards = [
     { icon: FolderKanban, label: 'Projects', value: stats?.projects || 0, color: 'text-blue-500' },
     { icon: FileText, label: 'Blog Posts', value: stats?.posts || 0, color: 'text-green-500' },
     { icon: Wrench, label: 'Services', value: stats?.services || 0, color: 'text-purple-500' },
     { icon: Mail, label: 'Messages', value: stats?.contacts || 0, color: 'text-orange-500', badge: unreadContacts },
   ];
 
   return (
     <AdminLayout title="Dashboard">
       {/* Stats Grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
         {statCards.map((stat, index) => (
           <div key={index} className="p-6 rounded-2xl bg-card border border-border">
             <div className="flex items-center justify-between mb-4">
               <div className={`w-12 h-12 rounded-xl bg-muted flex items-center justify-center ${stat.color}`}>
                 <stat.icon className="w-6 h-6" />
               </div>
               {stat.badge !== undefined && stat.badge > 0 && (
                 <span className="px-2 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                   {stat.badge} new
                 </span>
               )}
             </div>
             <h3 className="text-3xl font-bold text-foreground">{stat.value}</h3>
             <p className="text-muted-foreground">{stat.label}</p>
           </div>
         ))}
       </div>
 
       {/* Quick Actions */}
       <div className="p-6 rounded-2xl bg-card border border-border">
         <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
           <TrendingUp className="w-5 h-5 text-primary" />
           Quick Actions
         </h2>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
           <a
             href="/admin/projects"
             className="p-4 rounded-xl bg-muted hover:bg-muted/80 transition-colors text-center"
           >
             <FolderKanban className="w-8 h-8 text-primary mx-auto mb-2" />
             <span className="font-medium text-foreground">Manage Projects</span>
           </a>
           <a
             href="/admin/blog"
             className="p-4 rounded-xl bg-muted hover:bg-muted/80 transition-colors text-center"
           >
             <FileText className="w-8 h-8 text-primary mx-auto mb-2" />
             <span className="font-medium text-foreground">Write Blog Post</span>
           </a>
           <a
             href="/admin/services"
             className="p-4 rounded-xl bg-muted hover:bg-muted/80 transition-colors text-center"
           >
             <Wrench className="w-8 h-8 text-primary mx-auto mb-2" />
             <span className="font-medium text-foreground">Edit Services</span>
           </a>
           <a
             href="/admin/contacts"
             className="p-4 rounded-xl bg-muted hover:bg-muted/80 transition-colors text-center"
           >
             <Mail className="w-8 h-8 text-primary mx-auto mb-2" />
             <span className="font-medium text-foreground">View Messages</span>
           </a>
         </div>
       </div>
     </AdminLayout>
   );
 };
 
 export default Dashboard;