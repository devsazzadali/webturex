 import { ReactNode, useState } from 'react';
 import { Link, useLocation, useNavigate } from 'react-router-dom';
 import { useAuth } from '@/hooks/useAuth';
 import { Button } from '@/components/ui/button';
 import {
   LayoutDashboard,
   FolderKanban,
   FileText,
   Wrench,
  ShoppingBag,
   Mail,
   LogOut,
   Menu,
   X,
   ChevronRight,
 } from 'lucide-react';
 
 interface AdminLayoutProps {
   children: ReactNode;
   title: string;
 }
 
 const navItems = [
   { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
   { icon: FolderKanban, label: 'Projects', href: '/admin/projects' },
  { icon: ShoppingBag, label: 'Products', href: '/admin/products' },
   { icon: FileText, label: 'Blog Posts', href: '/admin/blog' },
   { icon: Wrench, label: 'Services', href: '/admin/services' },
   { icon: Mail, label: 'Contact Messages', href: '/admin/contacts' },
 ];
 
 const AdminLayout = ({ children, title }: AdminLayoutProps) => {
   const { user, signOut, isAdmin, loading } = useAuth();
   const location = useLocation();
   const navigate = useNavigate();
   const [sidebarOpen, setSidebarOpen] = useState(false);
 
   const handleSignOut = async () => {
     await signOut();
     navigate('/auth');
   };
 
   if (loading) {
     return (
       <div className="min-h-screen bg-background flex items-center justify-center">
         <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
       </div>
     );
   }
 
   if (!user) {
     navigate('/auth');
     return null;
   }
 
   if (!isAdmin) {
     return (
       <div className="min-h-screen bg-background flex items-center justify-center p-4">
         <div className="text-center">
           <h1 className="text-2xl font-bold text-foreground mb-4">Access Denied</h1>
           <p className="text-muted-foreground mb-6">You don't have admin privileges.</p>
           <Button onClick={() => navigate('/')}>Back to Website</Button>
         </div>
       </div>
     );
   }
 
   return (
     <div className="min-h-screen bg-background">
       {/* Mobile Header */}
       <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-card border-b border-border z-50 flex items-center justify-between px-4">
         <button onClick={() => setSidebarOpen(!sidebarOpen)}>
           {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
         </button>
         <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
             <span className="text-primary-foreground font-bold">W</span>
           </div>
           <span className="font-bold">Admin</span>
         </div>
         <div className="w-6" />
       </header>
 
       {/* Sidebar */}
       <aside
         className={`fixed top-0 left-0 bottom-0 w-64 bg-card border-r border-border z-40 transform transition-transform lg:translate-x-0 ${
           sidebarOpen ? 'translate-x-0' : '-translate-x-full'
         }`}
       >
         <div className="h-full flex flex-col">
           {/* Logo */}
           <div className="p-6 border-b border-border">
             <Link to="/" className="flex items-center gap-2">
               <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                 <span className="text-primary-foreground font-bold text-xl">W</span>
               </div>
               <div>
                 <span className="font-bold text-foreground">WebTurex</span>
                 <p className="text-xs text-muted-foreground">Admin Panel</p>
               </div>
             </Link>
           </div>
 
           {/* Navigation */}
           <nav className="flex-1 p-4 space-y-1">
             {navItems.map((item) => {
               const isActive = location.pathname === item.href;
               return (
                 <Link
                   key={item.href}
                   to={item.href}
                   onClick={() => setSidebarOpen(false)}
                   className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                     isActive
                       ? 'bg-primary text-primary-foreground'
                       : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                   }`}
                 >
                   <item.icon className="w-5 h-5" />
                   <span className="font-medium">{item.label}</span>
                 </Link>
               );
             })}
           </nav>
 
           {/* User */}
           <div className="p-4 border-t border-border">
             <div className="flex items-center gap-3 mb-4">
               <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                 <span className="text-primary font-medium">
                   {user.email?.charAt(0).toUpperCase()}
                 </span>
               </div>
               <div className="flex-1 min-w-0">
                 <p className="text-sm font-medium text-foreground truncate">{user.email}</p>
                 <p className="text-xs text-muted-foreground">Admin</p>
               </div>
             </div>
             <Button variant="outline" className="w-full" onClick={handleSignOut}>
               <LogOut className="w-4 h-4" />
               Sign Out
             </Button>
           </div>
         </div>
       </aside>
 
       {/* Overlay */}
       {sidebarOpen && (
         <div
           className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 lg:hidden"
           onClick={() => setSidebarOpen(false)}
         />
       )}
 
       {/* Main Content */}
       <main className="lg:ml-64 min-h-screen pt-16 lg:pt-0">
         <div className="p-6 lg:p-8">
           {/* Breadcrumb */}
           <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
             <Link to="/admin" className="hover:text-foreground">Admin</Link>
             <ChevronRight className="w-4 h-4" />
             <span className="text-foreground">{title}</span>
           </div>
           
           {/* Title */}
           <h1 className="text-2xl font-bold text-foreground mb-6">{title}</h1>
           
           {children}
         </div>
       </main>
     </div>
   );
 };
 
 export default AdminLayout;