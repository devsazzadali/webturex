 import Header from '@/components/layout/Header';
 import Footer from '@/components/layout/Footer';
 import HeroSection from '@/components/home/HeroSection';
 import ServicesSection from '@/components/home/ServicesSection';
import FeaturedProjectsSection from '@/components/home/FeaturedProjectsSection';
import FeaturedProductsSection from '@/components/home/FeaturedProductsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
 import WhyUsSection from '@/components/home/WhyUsSection';
 import CTASection from '@/components/home/CTASection';
 import WhatsAppButton from '@/components/WhatsAppButton';
 
 const Index = () => {
   return (
     <div className="min-h-screen bg-background">
       <Header />
       <main>
         <HeroSection />
         <ServicesSection />
          <FeaturedProjectsSection />
          <FeaturedProductsSection />
          <TestimonialsSection />
         <WhyUsSection />
         <CTASection />
       </main>
       <Footer />
       <WhatsAppButton />
     </div>
   );
 };

export default Index;
