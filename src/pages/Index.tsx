import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import BrandLogos from '@/components/BrandLogos';
import ProductGrid from '@/components/ProductGrid';
import FeaturesSection from '@/components/FeaturesSection';
import { getBestSellers, getNewArrivals } from '@/data/products';

const Index = () => {
  const bestSellers = getBestSellers();
  const newArrivals = getNewArrivals();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <HeroSection />
        <BrandLogos />
        
        <ProductGrid
          products={bestSellers}
          title="Best Sellers"
          subtitle="Our most popular laptops loved by customers"
        />
        
        <FeaturesSection />
        
        <ProductGrid
          products={newArrivals}
          title="New Arrivals"
          subtitle="Check out the latest laptops just arrived"
        />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
