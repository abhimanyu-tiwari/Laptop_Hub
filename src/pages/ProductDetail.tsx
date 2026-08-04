import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShoppingCart, Heart, Share2, Star, ChevronLeft, ChevronRight,
  Cpu, MemoryStick, HardDrive, Monitor, Battery, Weight, Laptop
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductGrid from '@/components/ProductGrid';
import { getProductById, getProductsByBrand, formatPrice } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = productId ? getProductById(productId) : null;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <Button onClick={() => navigate('/laptops')}>Browse All Laptops</Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedProducts = getProductsByBrand(product.brand)
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  const specItems = [
    { icon: Cpu, label: 'Processor', value: product.specs.processor },
    { icon: MemoryStick, label: 'RAM', value: product.specs.ram },
    { icon: HardDrive, label: 'Storage', value: product.specs.storage },
    { icon: Monitor, label: 'Display', value: product.specs.display },
    { icon: Laptop, label: 'Graphics', value: product.specs.graphics },
    { icon: Battery, label: 'Battery', value: product.specs.battery },
    { icon: Weight, label: 'Weight', value: product.specs.weight },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-secondary/30 py-4">
          <div className="container">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <Link to={`/brand/${product.brand.toLowerCase()}`} className="hover:text-foreground">
                {product.brand}
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground">{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Product Section */}
        <section className="container py-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="img-zoom-container aspect-square rounded-2xl overflow-hidden bg-secondary/30">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                        selectedImage === index ? 'border-accent' : 'border-transparent'
                      }`}
                    >
                      <img src={image} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Brand & Title */}
              <div>
                <span className="text-sm font-semibold uppercase tracking-wider text-accent">
                  {product.brand}
                </span>
                <h1 className="text-3xl md:text-4xl font-bold mt-2">{product.name}</h1>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-warning text-warning'
                          : 'fill-muted text-muted'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-bold">{formatPrice(product.price)}</span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="px-3 py-1 text-sm font-semibold bg-destructive text-destructive-foreground rounded-full">
                      Save {formatPrice(product.originalPrice - product.price)}
                    </span>
                  </>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-success' : 'bg-destructive'}`} />
                <span className={product.inStock ? 'text-success' : 'text-destructive'}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              {/* Quick Specs */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-secondary/30 rounded-xl">
                <div>
                  <p className="text-xs text-muted-foreground">Processor</p>
                  <p className="text-sm font-medium">{product.specs.processor}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">RAM</p>
                  <p className="text-sm font-medium">{product.specs.ram}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Storage</p>
                  <p className="text-sm font-medium">{product.specs.storage}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Display</p>
                  <p className="text-sm font-medium">{product.specs.display}</p>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="font-medium">Quantity:</span>
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-secondary transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-secondary transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  variant={isInCart(product.id) ? 'secondary' : 'default'}
                  className="flex-1 gap-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {isInCart(product.id) ? 'Added to Cart' : 'Add to Cart'}
                </Button>
                <Button
                  onClick={handleBuyNow}
                  size="lg"
                  className="flex-1 cta-gradient border-0"
                >
                  Buy Now
                </Button>
              </div>

              {/* Secondary Actions */}
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Heart className="h-4 w-4" /> Add to Wishlist
                </Button>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Share2 className="h-4 w-4" /> Share
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Specifications */}
        <section className="bg-secondary/30 py-16">
          <div className="container">
            <h2 className="text-2xl font-bold mb-8">Full Specifications</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {specItems.map((spec, index) => (
                <motion.div
                  key={spec.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border/50"
                >
                  <div className="p-2 rounded-lg bg-accent/10 text-accent">
                    <spec.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{spec.label}</p>
                    <p className="font-medium">{spec.value}</p>
                  </div>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 }}
                className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border/50"
              >
                <div className="p-2 rounded-lg bg-accent/10 text-accent">
                  <Laptop className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Operating System</p>
                  <p className="font-medium">{product.specs.os}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <ProductGrid
            products={relatedProducts}
            title={`More from ${product.brand}`}
            subtitle="You might also like these laptops"
          />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
