import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Sparkles, TrendingUp } from 'lucide-react';
import { Product, formatPrice } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addToCart, isInCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="group"
    >
      <Link to={`/product/${product.id}`}>
        <div className="product-card relative bg-card rounded-2xl overflow-hidden border border-border/50">
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
            {product.isNew && (
              <span className="badge-new flex items-center gap-1">
                <Sparkles className="h-3 w-3" /> New
              </span>
            )}
            {product.isBestSeller && (
              <span className="flex items-center gap-1 bg-warning text-warning-foreground px-2 py-1 text-xs font-semibold rounded-full">
                <TrendingUp className="h-3 w-3" /> Best Seller
              </span>
            )}
            {product.discount && product.discount > 0 && (
              <span className="badge-sale">
                -{product.discount}%
              </span>
            )}
          </div>

          {/* Image */}
          <div className="img-zoom-container aspect-[4/3] bg-secondary/30">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            {/* Brand */}
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              {product.brand}
            </span>

            {/* Name */}
            <h3 className="font-semibold text-card-foreground line-clamp-2 group-hover:text-accent transition-colors">
              {product.name}
            </h3>

            {/* Quick Specs */}
            <p className="text-xs text-muted-foreground line-clamp-1">
              {product.specs.processor} • {product.specs.ram} • {product.specs.storage}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="text-sm font-medium">{product.rating}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-card-foreground">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              className="w-full gap-2"
              variant={isInCart(product.id) ? 'secondary' : 'default'}
            >
              <ShoppingCart className="h-4 w-4" />
              {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
