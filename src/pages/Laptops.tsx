import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductGrid from '@/components/ProductGrid';
import { products, getProductsByBrand, brands, categories, Product } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { SlidersHorizontal, X } from 'lucide-react';

const Laptops = () => {
  const { brandId } = useParams();
  const [priceRange, setPriceRange] = useState([0, 400000]);
  const [selectedRam, setSelectedRam] = useState<string[]>([]);
  const [selectedStorage, setSelectedStorage] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const brand = brandId ? brands.find(b => b.id === brandId) : null;
  const baseProducts = brandId ? getProductsByBrand(brandId) : products;

  const ramOptions = ['8GB', '16GB', '32GB', '64GB'];
  const storageOptions = ['256GB', '512GB', '1TB', '2TB'];

  const filteredProducts = useMemo(() => {
    return baseProducts.filter(product => {
      const inPriceRange = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesRam = selectedRam.length === 0 || selectedRam.some(r => product.specs.ram.includes(r));
      const matchesStorage = selectedStorage.length === 0 || selectedStorage.some(s => product.specs.storage.includes(s));
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      return inPriceRange && matchesRam && matchesStorage && matchesCategory;
    });
  }, [baseProducts, priceRange, selectedRam, selectedStorage, selectedCategories]);

  const toggleFilter = (value: string, selected: string[], setSelected: (v: string[]) => void) => {
    if (selected.includes(value)) {
      setSelected(selected.filter(v => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  const clearFilters = () => {
    setPriceRange([0, 400000]);
    setSelectedRam([]);
    setSelectedStorage([]);
    setSelectedCategories([]);
  };

  const hasActiveFilters = priceRange[0] > 0 || priceRange[1] < 400000 || 
    selectedRam.length > 0 || selectedStorage.length > 0 || selectedCategories.length > 0;

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-4">Price Range</h3>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={0}
          max={400000}
          step={10000}
          className="mb-4"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>₹{priceRange[0].toLocaleString()}</span>
          <span>₹{priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-4">Category</h3>
        <div className="space-y-3">
          {categories.map(category => (
            <div key={category.id} className="flex items-center gap-3">
              <Checkbox
                id={`cat-${category.id}`}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={() => toggleFilter(category.id, selectedCategories, setSelectedCategories)}
              />
              <Label htmlFor={`cat-${category.id}`} className="text-sm cursor-pointer">
                {category.icon} {category.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* RAM */}
      <div>
        <h3 className="font-semibold mb-4">RAM</h3>
        <div className="space-y-3">
          {ramOptions.map(ram => (
            <div key={ram} className="flex items-center gap-3">
              <Checkbox
                id={`ram-${ram}`}
                checked={selectedRam.includes(ram)}
                onCheckedChange={() => toggleFilter(ram, selectedRam, setSelectedRam)}
              />
              <Label htmlFor={`ram-${ram}`} className="text-sm cursor-pointer">{ram}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Storage */}
      <div>
        <h3 className="font-semibold mb-4">Storage</h3>
        <div className="space-y-3">
          {storageOptions.map(storage => (
            <div key={storage} className="flex items-center gap-3">
              <Checkbox
                id={`storage-${storage}`}
                checked={selectedStorage.includes(storage)}
                onCheckedChange={() => toggleFilter(storage, selectedStorage, setSelectedStorage)}
              />
              <Label htmlFor={`storage-${storage}`} className="text-sm cursor-pointer">{storage}</Label>
            </div>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          <X className="h-4 w-4 mr-2" /> Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-secondary/50 py-12">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                {brand ? `${brand.name} Laptops` : 'All Laptops'}
              </h1>
              <p className="text-muted-foreground">
                {filteredProducts.length} products found
              </p>
            </motion.div>
          </div>
        </section>

        <div className="container py-8">
          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <div className="sticky top-24 p-6 rounded-2xl bg-card border border-border/50">
                <h2 className="text-lg font-semibold mb-6">Filters</h2>
                <FilterContent />
              </div>
            </aside>

            {/* Products */}
            <div className="flex-1">
              {/* Mobile Filter Button */}
              <div className="lg:hidden mb-6">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full gap-2">
                      <SlidersHorizontal className="h-4 w-4" />
                      Filters
                      {hasActiveFilters && (
                        <span className="ml-2 px-2 py-0.5 text-xs bg-accent text-accent-foreground rounded-full">
                          Active
                        </span>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterContent />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              <ProductGrid products={filteredProducts} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Laptops;
