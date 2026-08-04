import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, Truck, Check, ChevronRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';

type Step = 'address' | 'payment' | 'confirm';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [step, setStep] = useState<Step>('address');
  const [isProcessing, setIsProcessing] = useState(false);

  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('upi');

  const totalPrice = getTotalPrice();
  const shippingCost = totalPrice >= 50000 ? 0 : 499;
  const finalTotal = totalPrice + shippingCost;

  if (!isAuthenticated) {
    navigate('/auth?redirect=/checkout');
    return null;
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.fullName || !address.phone || !address.addressLine1 || !address.city || !address.state || !address.pincode) {
      toast.error('Please fill all required fields');
      return;
    }
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirm');
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    clearCart();
    toast.success('Order placed successfully!');
    navigate('/orders');
  };

  const steps = [
    { id: 'address', label: 'Address', icon: MapPin },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'confirm', label: 'Confirm', icon: Check },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === step);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-secondary/30">
        <div className="container py-12">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-12">
            {steps.map((s, index) => (
              <div key={s.id} className="flex items-center">
                <div className={`flex items-center gap-2 ${index <= currentStepIndex ? 'text-accent' : 'text-muted-foreground'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    index < currentStepIndex ? 'bg-accent text-accent-foreground' :
                    index === currentStepIndex ? 'bg-accent/20 text-accent border-2 border-accent' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {index < currentStepIndex ? <Check className="h-5 w-5" /> : <s.icon className="h-5 w-5" />}
                  </div>
                  <span className="hidden sm:inline font-medium">{s.label}</span>
                </div>
                {index < steps.length - 1 && (
                  <ChevronRight className="h-5 w-5 mx-4 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-card rounded-xl border border-border/50 p-6 md:p-8"
              >
                {/* Address Step */}
                {step === 'address' && (
                  <form onSubmit={handleAddressSubmit} className="space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <Truck className="h-6 w-6 text-accent" />
                      <h2 className="text-xl font-semibold">Delivery Address</h2>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name *</Label>
                        <Input
                          id="fullName"
                          value={address.fullName}
                          onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                          placeholder="John Doe"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={address.phone}
                          onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="addressLine1">Address Line 1 *</Label>
                      <Input
                        id="addressLine1"
                        value={address.addressLine1}
                        onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })}
                        placeholder="House/Flat No., Building Name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="addressLine2">Address Line 2</Label>
                      <Input
                        id="addressLine2"
                        value={address.addressLine2}
                        onChange={(e) => setAddress({ ...address, addressLine2: e.target.value })}
                        placeholder="Street, Area (Optional)"
                      />
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          value={address.city}
                          onChange={(e) => setAddress({ ...address, city: e.target.value })}
                          placeholder="Bangalore"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          value={address.state}
                          onChange={(e) => setAddress({ ...address, state: e.target.value })}
                          placeholder="Karnataka"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pincode">Pincode *</Label>
                        <Input
                          id="pincode"
                          value={address.pincode}
                          onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                          placeholder="560001"
                          required
                        />
                      </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Continue to Payment
                    </Button>
                  </form>
                )}

                {/* Payment Step */}
                {step === 'payment' && (
                  <form onSubmit={handlePaymentSubmit} className="space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <CreditCard className="h-6 w-6 text-accent" />
                      <h2 className="text-xl font-semibold">Payment Method</h2>
                    </div>

                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                      <div className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                        paymentMethod === 'upi' ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50'
                      }`}>
                        <RadioGroupItem value="upi" id="upi" />
                        <Label htmlFor="upi" className="flex-1 cursor-pointer">
                          <span className="font-semibold">UPI Payment</span>
                          <p className="text-sm text-muted-foreground">GPay, PhonePe, Paytm</p>
                        </Label>
                        <div className="flex gap-2">
                          <span className="text-2xl">📱</span>
                        </div>
                      </div>

                      <div className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                        paymentMethod === 'card' ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50'
                      }`}>
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex-1 cursor-pointer">
                          <span className="font-semibold">Credit / Debit Card</span>
                          <p className="text-sm text-muted-foreground">Visa, Mastercard, RuPay</p>
                        </Label>
                        <div className="flex gap-2">
                          <span className="text-2xl">💳</span>
                        </div>
                      </div>

                      <div className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                        paymentMethod === 'netbanking' ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50'
                      }`}>
                        <RadioGroupItem value="netbanking" id="netbanking" />
                        <Label htmlFor="netbanking" className="flex-1 cursor-pointer">
                          <span className="font-semibold">Net Banking</span>
                          <p className="text-sm text-muted-foreground">All major banks supported</p>
                        </Label>
                        <div className="flex gap-2">
                          <span className="text-2xl">🏦</span>
                        </div>
                      </div>

                      <div className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                        paymentMethod === 'cod' ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50'
                      }`}>
                        <RadioGroupItem value="cod" id="cod" />
                        <Label htmlFor="cod" className="flex-1 cursor-pointer">
                          <span className="font-semibold">Cash on Delivery</span>
                          <p className="text-sm text-muted-foreground">Pay when you receive</p>
                        </Label>
                        <div className="flex gap-2">
                          <span className="text-2xl">💵</span>
                        </div>
                      </div>
                    </RadioGroup>

                    <div className="flex gap-4">
                      <Button type="button" variant="outline" size="lg" onClick={() => setStep('address')}>
                        Back
                      </Button>
                      <Button type="submit" size="lg" className="flex-1">
                        Review Order
                      </Button>
                    </div>
                  </form>
                )}

                {/* Confirm Step */}
                {step === 'confirm' && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <Check className="h-6 w-6 text-accent" />
                      <h2 className="text-xl font-semibold">Review & Confirm</h2>
                    </div>

                    {/* Delivery Address */}
                    <div className="p-4 rounded-xl bg-secondary/50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Delivery Address</span>
                        <Button variant="ghost" size="sm" onClick={() => setStep('address')}>Edit</Button>
                      </div>
                      <p className="text-sm">{address.fullName}</p>
                      <p className="text-sm text-muted-foreground">
                        {address.addressLine1}, {address.addressLine2 && `${address.addressLine2}, `}
                        {address.city}, {address.state} - {address.pincode}
                      </p>
                      <p className="text-sm text-muted-foreground">Phone: {address.phone}</p>
                    </div>

                    {/* Payment Method */}
                    <div className="p-4 rounded-xl bg-secondary/50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Payment Method</span>
                        <Button variant="ghost" size="sm" onClick={() => setStep('payment')}>Edit</Button>
                      </div>
                      <p className="text-sm capitalize">
                        {paymentMethod === 'upi' && 'UPI Payment (GPay, PhonePe, Paytm)'}
                        {paymentMethod === 'card' && 'Credit / Debit Card'}
                        {paymentMethod === 'netbanking' && 'Net Banking'}
                        {paymentMethod === 'cod' && 'Cash on Delivery'}
                      </p>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-4">
                      <span className="font-semibold">Order Items</span>
                      {items.map((item) => (
                        <div key={item.product.id} className="flex gap-4 p-3 rounded-lg bg-secondary/30">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium line-clamp-1">{item.product.name}</p>
                            <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-semibold">{formatPrice(item.product.price * item.quantity)}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <Button type="button" variant="outline" size="lg" onClick={() => setStep('payment')}>
                        Back
                      </Button>
                      <Button
                        onClick={handlePlaceOrder}
                        size="lg"
                        className="flex-1 cta-gradient border-0"
                        disabled={isProcessing}
                      >
                        {isProcessing ? 'Processing...' : `Place Order - ${formatPrice(finalTotal)}`}
                      </Button>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 p-6 bg-card rounded-xl border border-border/50">
                <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal ({items.length} items)</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className={shippingCost === 0 ? 'text-success' : ''}>
                      {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                    </span>
                  </div>
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span>{formatPrice(finalTotal)}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Inclusive of all taxes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;
