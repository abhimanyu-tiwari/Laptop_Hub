import { Link } from 'react-router-dom';
import { Laptop, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { brands } from '@/data/products';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Laptop className="h-6 w-6" />
              </div>
              <span>TechLaptop</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Your one-stop destination for premium laptops from all major brands. 
              Experience technology at its finest with original brand pricing.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Shop by Brand */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Shop by Brand</h3>
            <ul className="space-y-2">
              {brands.map((brand) => (
                <li key={brand.id}>
                  <Link 
                    to={`/brand/${brand.id}`} 
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {brand.name} Laptops
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/laptops" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                  All Laptops
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                  My Cart
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                  Track Orders
                </Link>
              </li>
              <li>
                <Link to="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link to="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>123 Tech Street, Electronic City, Bangalore 560100</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>support@techlaptop.in</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
          <p>© 2024 TechLaptop. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-6 opacity-70" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-70" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-6 opacity-70" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
