 import AdminLayout from '@/components/admin/AdminLayout';
 import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
 import { supabase } from '@/integrations/supabase/client';
 import { Button } from '@/components/ui/button';
 import { toast } from 'sonner';
 import { Trash2, Mail, MailOpen, Eye } from 'lucide-react';
 import { useState } from 'react';
 import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
 } from '@/components/ui/dialog';
 
 interface ContactSubmission {
   id: string;
   name: string;
   email: string;
   subject: string | null;
   message: string;
   read: boolean | null;
   created_at: string;
 }
 
 const ContactsAdmin = () => {
   const queryClient = useQueryClient();
   const [selectedMessage, setSelectedMessage] = useState<ContactSubmission | null>(null);
 
   const { data: contacts, isLoading } = useQuery({
     queryKey: ['admin-contacts'],
     queryFn: async () => {
       const { data, error } = await supabase
         .from('contact_submissions')
         .select('*')
         .order('created_at', { ascending: false });
       if (error) throw error;
       return data as ContactSubmission[];
     },
   });
 
   const markReadMutation = useMutation({
     mutationFn: async ({ id, read }: { id: string; read: boolean }) => {
       const { error } = await supabase
         .from('contact_submissions')
         .update({ read })
         .eq('id', id);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-contacts'] });
     },
     onError: (error) => toast.error(error.message),
   });
 
   const deleteMutation = useMutation({
     mutationFn: async (id: string) => {
       const { error } = await supabase.from('contact_submissions').delete().eq('id', id);
       if (error) throw error;
     },
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['admin-contacts'] });
       toast.success('Message deleted successfully');
     },
     onError: (error) => toast.error(error.message),
   });
 
   const handleView = (contact: ContactSubmission) => {
     setSelectedMessage(contact);
     if (!contact.read) {
       markReadMutation.mutate({ id: contact.id, read: true });
     }
   };
 
   const formatDate = (date: string) => {
     return new Date(date).toLocaleDateString('en-US', {
       year: 'numeric',
       month: 'short',
       day: 'numeric',
       hour: '2-digit',
       minute: '2-digit',
     });
   };
 
   return (
     <AdminLayout title="Contact Messages">
       <div className="mb-6">
         <p className="text-muted-foreground">View and manage contact form submissions</p>
       </div>
 
       {isLoading ? (
         <div className="flex justify-center py-12">
           <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
         </div>
       ) : contacts?.length === 0 ? (
         <div className="text-center py-12 bg-card rounded-2xl border border-border">
           <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
           <h3 className="text-lg font-medium text-foreground mb-2">No messages yet</h3>
           <p className="text-muted-foreground">Contact form submissions will appear here</p>
         </div>
       ) : (
         <div className="grid gap-4">
           {contacts?.map((contact) => (
             <div
               key={contact.id}
               className={`flex items-center gap-4 p-4 bg-card rounded-xl border transition-colors cursor-pointer hover:border-primary/50 ${
                 contact.read ? 'border-border' : 'border-primary/30 bg-primary/5'
               }`}
               onClick={() => handleView(contact)}
             >
               <div className={`w-10 h-10 rounded-full flex items-center justify-center ${contact.read ? 'bg-muted' : 'bg-primary/10'}`}>
                 {contact.read ? (
                   <MailOpen className="w-5 h-5 text-muted-foreground" />
                 ) : (
                   <Mail className="w-5 h-5 text-primary" />
                 )}
               </div>
               <div className="flex-1 min-w-0">
                 <div className="flex items-center gap-2">
                   <h3 className={`font-medium truncate ${contact.read ? 'text-foreground' : 'text-primary'}`}>
                     {contact.name}
                   </h3>
                   {!contact.read && (
                     <span className="px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                       New
                     </span>
                   )}
                 </div>
                 <p className="text-sm text-muted-foreground truncate">{contact.subject || 'No subject'}</p>
               </div>
               <div className="text-right">
                 <p className="text-xs text-muted-foreground">{formatDate(contact.created_at)}</p>
                 <p className="text-xs text-muted-foreground truncate max-w-[150px]">{contact.email}</p>
               </div>
               <div className="flex items-center gap-2">
                 <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); handleView(contact); }}>
                   <Eye className="w-4 h-4" />
                 </Button>
                 <Button
                   variant="ghost"
                   size="icon"
                   onClick={(e) => {
                     e.stopPropagation();
                     if (confirm('Are you sure you want to delete this message?')) {
                       deleteMutation.mutate(contact.id);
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
 
       <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
         <DialogContent className="max-w-lg">
           <DialogHeader>
             <DialogTitle>Message from {selectedMessage?.name}</DialogTitle>
           </DialogHeader>
           {selectedMessage && (
             <div className="space-y-4">
               <div className="grid grid-cols-2 gap-4 text-sm">
                 <div>
                   <p className="text-muted-foreground">Email</p>
                   <a href={`mailto:${selectedMessage.email}`} className="text-primary hover:underline">
                     {selectedMessage.email}
                   </a>
                 </div>
                 <div>
                   <p className="text-muted-foreground">Date</p>
                   <p className="text-foreground">{formatDate(selectedMessage.created_at)}</p>
                 </div>
               </div>
               {selectedMessage.subject && (
                 <div>
                   <p className="text-sm text-muted-foreground mb-1">Subject</p>
                   <p className="font-medium text-foreground">{selectedMessage.subject}</p>
                 </div>
               )}
               <div>
                 <p className="text-sm text-muted-foreground mb-1">Message</p>
                 <div className="p-4 bg-muted rounded-xl">
                   <p className="text-foreground whitespace-pre-wrap">{selectedMessage.message}</p>
                 </div>
               </div>
               <div className="flex gap-2 pt-4">
                 <Button asChild className="flex-1">
                   <a href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject || 'Your inquiry'}`}>
                     <Mail className="w-4 h-4" />
                     Reply via Email
                   </a>
                 </Button>
               </div>
             </div>
           )}
         </DialogContent>
       </Dialog>
     </AdminLayout>
   );
 };
 
 export default ContactsAdmin;