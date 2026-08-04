import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { brands } from '@/data/products';

const BrandLogos = () => {
  const brandLogos = [
    { id: 'hp', name: 'HP', text: 'HP' },
    { id: 'dell', name: 'Dell', text: 'DELL' },
    { id: 'lenovo', name: 'Lenovo', text: 'Lenovo' },
    { id: 'asus', name: 'Asus', text: 'ASUS' },
    { id: 'apple', name: 'Apple', text: '' },
  ];

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl font-bold mb-2">Shop by Brand</h2>
          <p className="text-muted-foreground">Explore laptops from world's leading manufacturers</p>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {brandLogos.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/brand/${brand.id}`}
                className="brand-logo flex items-center justify-center h-16 w-32"
              >
                {brand.id === 'apple' ? (
                  <svg viewBox="0 0 24 24" className="h-10 w-10 fill-foreground">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                ) : (
                  <span className="text-2xl font-bold text-foreground tracking-tight">
                    {brand.text}
                  </span>
                )}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandLogos;
