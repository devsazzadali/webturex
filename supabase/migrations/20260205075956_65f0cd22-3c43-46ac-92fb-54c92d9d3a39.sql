-- Create products table
CREATE TABLE public.products (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    title_bn TEXT,
    description TEXT,
    description_bn TEXT,
    price DECIMAL(10,2) NOT NULL,
    category TEXT,
    rating DECIMAL(2,1) DEFAULT 5.0,
    features JSONB DEFAULT '[]'::jsonb,
    image_url TEXT,
    demo_url TEXT,
    published BOOLEAN DEFAULT true,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Published products are viewable by everyone"
ON public.products FOR SELECT
USING ((published = true) OR is_admin());

CREATE POLICY "Admins can create products"
ON public.products FOR INSERT
WITH CHECK (is_admin());

CREATE POLICY "Admins can update products"
ON public.products FOR UPDATE
USING (is_admin());

CREATE POLICY "Admins can delete products"
ON public.products FOR DELETE
USING (is_admin());

-- Add trigger for updated_at
CREATE TRIGGER update_products_updated_at
BEFORE UPDATE ON public.products
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample products
INSERT INTO public.products (title, title_bn, description, description_bn, price, category, rating, features, image_url, demo_url, published, featured) VALUES
('Complete Fashion Store', 'সম্পূর্ণ ফ্যাশন স্টোর', 'A fully-featured e-commerce solution for fashion retailers with modern design and powerful admin panel.', 'আধুনিক ডিজাইন এবং শক্তিশালী অ্যাডমিন প্যানেল সহ ফ্যাশন খুচরা বিক্রেতাদের জন্য সম্পূর্ণ বৈশিষ্ট্যযুক্ত ই-কমার্স সমাধান।', 299.00, 'E-commerce', 4.9, '["Responsive design", "Payment integration", "Inventory system", "Admin panel", "Multi-currency support"]', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80', 'https://demo.webturex.com/fashion', true, true),
('Restaurant Ordering System', 'রেস্টুরেন্ট অর্ডারিং সিস্টেম', 'Complete restaurant management with online ordering, table reservations, and delivery tracking.', 'অনলাইন অর্ডারিং, টেবিল রিজার্ভেশন এবং ডেলিভারি ট্র্যাকিং সহ সম্পূর্ণ রেস্টুরেন্ট ম্যানেজমেন্ট।', 399.00, 'Food & Delivery', 4.8, '["Online ordering", "Table reservation", "Delivery tracking", "POS integration", "Kitchen display"]', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', 'https://demo.webturex.com/restaurant', true, true),
('Multi-Vendor Marketplace', 'মাল্টি-ভেন্ডর মার্কেটপ্লেস', 'Build your own Amazon-style marketplace with multiple vendors, commission system, and analytics.', 'একাধিক বিক্রেতা, কমিশন সিস্টেম এবং অ্যানালিটিক্স সহ আপনার নিজস্ব আমাজন-স্টাইল মার্কেটপ্লেস তৈরি করুন।', 599.00, 'Marketplace', 4.9, '["Multi-vendor", "Commission system", "Seller dashboard", "Advanced analytics", "Dispute management"]', 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80', 'https://demo.webturex.com/marketplace', true, true),
('SaaS Starter Kit', 'SaaS স্টার্টার কিট', 'Launch your SaaS product faster with authentication, billing, team management, and API ready.', 'প্রমাণীকরণ, বিলিং, টিম ম্যানেজমেন্ট এবং API প্রস্তুত সহ আপনার SaaS পণ্য দ্রুত চালু করুন।', 499.00, 'SaaS', 5.0, '["Auth system", "Subscription billing", "Team management", "API ready", "Analytics dashboard"]', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80', 'https://demo.webturex.com/saas', true, true),
('Real Estate Portal', 'রিয়েল এস্টেট পোর্টাল', 'Property listing platform with advanced search, virtual tours, and agent management.', 'উন্নত অনুসন্ধান, ভার্চুয়াল ট্যুর এবং এজেন্ট ম্যানেজমেন্ট সহ সম্পত্তি তালিকা প্ল্যাটফর্ম।', 449.00, 'Real Estate', 4.7, '["Property listings", "Virtual tours", "Agent profiles", "Mortgage calculator", "Map integration"]', 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80', 'https://demo.webturex.com/realestate', true, false),
('Learning Management System', 'লার্নিং ম্যানেজমেন্ট সিস্টেম', 'Complete LMS for online courses with video hosting, quizzes, certificates, and student tracking.', 'ভিডিও হোস্টিং, কুইজ, সার্টিফিকেট এবং ছাত্র ট্র্যাকিং সহ অনলাইন কোর্সের জন্য সম্পূর্ণ LMS।', 549.00, 'Education', 4.8, '["Video courses", "Quiz system", "Certificates", "Progress tracking", "Discussion forums"]', 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80', 'https://demo.webturex.com/lms', true, false);