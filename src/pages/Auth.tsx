 import { useState, useEffect } from 'react';
 import { useNavigate } from 'react-router-dom';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { useAuth } from '@/hooks/useAuth';
 import { toast } from 'sonner';
 import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
 import { z } from 'zod';
 
 const emailSchema = z.string().email('Please enter a valid email address');
 const passwordSchema = z.string().min(6, 'Password must be at least 6 characters');
 
 const Auth = () => {
   const [isLogin, setIsLogin] = useState(true);
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   const [showPassword, setShowPassword] = useState(false);
   const [loading, setLoading] = useState(false);
   const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
   const { user, signIn, signUp } = useAuth();
   const navigate = useNavigate();
 
   useEffect(() => {
     if (user) {
       navigate('/admin');
     }
   }, [user, navigate]);
 
   const validateForm = () => {
     const newErrors: { email?: string; password?: string } = {};
     
     const emailResult = emailSchema.safeParse(email);
     if (!emailResult.success) {
       newErrors.email = emailResult.error.errors[0].message;
     }
     
     const passwordResult = passwordSchema.safeParse(password);
     if (!passwordResult.success) {
       newErrors.password = passwordResult.error.errors[0].message;
     }
     
     setErrors(newErrors);
     return Object.keys(newErrors).length === 0;
   };
 
   const handleSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     
     if (!validateForm()) return;
     
     setLoading(true);
 
     if (isLogin) {
       const { error } = await signIn(email, password);
       if (error) {
         if (error.message.includes('Invalid login credentials')) {
           toast.error('Invalid email or password');
         } else {
           toast.error(error.message);
         }
       } else {
         toast.success('Welcome back!');
         navigate('/admin');
       }
     } else {
       const { error } = await signUp(email, password);
       if (error) {
         if (error.message.includes('already registered')) {
           toast.error('This email is already registered. Please sign in.');
         } else {
           toast.error(error.message);
         }
       } else {
         toast.success('Account created! Please check your email to confirm.');
       }
     }
 
     setLoading(false);
   };
 
   return (
     <div className="min-h-screen bg-background flex items-center justify-center p-4">
       <div className="w-full max-w-md">
         {/* Logo */}
         <div className="text-center mb-8">
           <div className="inline-flex items-center gap-2 mb-4">
             <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
               <span className="text-primary-foreground font-bold text-2xl">W</span>
             </div>
             <span className="text-2xl font-bold text-foreground">WebTurex</span>
           </div>
           <h1 className="text-2xl font-bold text-foreground">
             {isLogin ? 'Welcome Back' : 'Create Account'}
           </h1>
           <p className="text-muted-foreground mt-2">
             {isLogin ? 'Sign in to access admin panel' : 'Sign up for a new account'}
           </p>
         </div>
 
         {/* Form */}
         <form onSubmit={handleSubmit} className="space-y-4 bg-card p-8 rounded-3xl border border-border">
           <div>
             <label className="block text-sm font-medium text-foreground mb-2">Email</label>
             <div className="relative">
               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
               <Input
                 type="email"
                 placeholder="you@example.com"
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 className="pl-10"
                 required
               />
             </div>
             {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
           </div>
 
           <div>
             <label className="block text-sm font-medium text-foreground mb-2">Password</label>
             <div className="relative">
               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
               <Input
                 type={showPassword ? 'text' : 'password'}
                 placeholder="••••••••"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 className="pl-10 pr-10"
                 required
               />
               <button
                 type="button"
                 onClick={() => setShowPassword(!showPassword)}
                 className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
               >
                 {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
               </button>
             </div>
             {errors.password && <p className="text-destructive text-sm mt-1">{errors.password}</p>}
           </div>
 
           <Button type="submit" className="w-full" size="lg" disabled={loading}>
             {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
             <ArrowRight className="w-4 h-4" />
           </Button>
 
           <div className="text-center">
             <button
               type="button"
               onClick={() => setIsLogin(!isLogin)}
               className="text-sm text-muted-foreground hover:text-primary"
             >
               {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
             </button>
           </div>
         </form>
 
         {/* Back to home */}
         <div className="text-center mt-6">
           <a href="/" className="text-sm text-muted-foreground hover:text-primary">
             ← Back to website
           </a>
         </div>
       </div>
     </div>
   );
 };
 
 export default Auth;