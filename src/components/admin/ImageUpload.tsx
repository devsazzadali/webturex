 import { useState, useRef } from 'react';
 import { Button } from '@/components/ui/button';
 import { supabase } from '@/integrations/supabase/client';
 import { Upload, X, Image as ImageIcon } from 'lucide-react';
 import { toast } from 'sonner';
 
 interface ImageUploadProps {
   value?: string;
   onChange: (url: string) => void;
   folder?: string;
 }
 
 const ImageUpload = ({ value, onChange, folder = 'uploads' }: ImageUploadProps) => {
   const [uploading, setUploading] = useState(false);
   const inputRef = useRef<HTMLInputElement>(null);
 
   const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
     const file = e.target.files?.[0];
     if (!file) return;
 
     if (!file.type.startsWith('image/')) {
       toast.error('Please select an image file');
       return;
     }
 
     if (file.size > 5 * 1024 * 1024) {
       toast.error('Image must be less than 5MB');
       return;
     }
 
     setUploading(true);
     try {
       const fileExt = file.name.split('.').pop();
       const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
 
       const { error: uploadError } = await supabase.storage
         .from('media')
         .upload(fileName, file);
 
       if (uploadError) throw uploadError;
 
       const { data: { publicUrl } } = supabase.storage
         .from('media')
         .getPublicUrl(fileName);
 
       onChange(publicUrl);
       toast.success('Image uploaded successfully');
     } catch (error) {
       console.error('Upload error:', error);
       toast.error('Failed to upload image');
     } finally {
       setUploading(false);
       if (inputRef.current) {
         inputRef.current.value = '';
       }
     }
   };
 
   const handleRemove = () => {
     onChange('');
   };
 
   return (
     <div className="space-y-3">
       <input
         ref={inputRef}
         type="file"
         accept="image/jpeg,image/png,image/webp,image/gif"
         onChange={handleUpload}
         className="hidden"
       />
       
       {value ? (
         <div className="relative rounded-xl overflow-hidden border border-border">
           <img
             src={value}
             alt="Preview"
             className="w-full h-48 object-cover"
           />
           <Button
             type="button"
             variant="destructive"
             size="icon"
             className="absolute top-2 right-2"
             onClick={handleRemove}
           >
             <X className="w-4 h-4" />
           </Button>
         </div>
       ) : (
         <button
           type="button"
           onClick={() => inputRef.current?.click()}
           disabled={uploading}
           className="w-full h-48 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-3 hover:border-primary/50 hover:bg-muted/50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
         >
           {uploading ? (
             <>
               <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
               <span className="text-sm text-muted-foreground">Uploading...</span>
             </>
           ) : (
             <>
               <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                 <ImageIcon className="w-6 h-6 text-primary" />
               </div>
               <div className="text-center">
                 <p className="text-sm font-medium text-foreground">Click to upload image</p>
                 <p className="text-xs text-muted-foreground">JPG, PNG, WebP, GIF (max 5MB)</p>
               </div>
             </>
           )}
         </button>
       )}
     </div>
   );
 };
 
 export default ImageUpload;