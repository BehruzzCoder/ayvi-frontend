import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import HomePage from '@/pages/HomePage';
import CatalogPage from '@/pages/CatalogPage';
import ProductPage from '@/pages/ProductPage';
import CategoryPage from '@/pages/CategoryPage';
import ThankYouPage from '@/pages/ThankYouPage';
import AdminPage from '@/pages/AdminPage';
import AuthPage from '@/pages/AuthPage';
import { getAllProducts, saveCategories, saveProducts, type Product } from '@/data/products';
import { createOrder, fetchCategories, fetchCustomProducts, fetchProductOverrides } from '@/lib/api';
import { getAuthToken, getCurrentUser } from '@/lib/auth';

export interface CartItem {
  product: Product;
  quantity: number;
}

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<{ orderId?: string } | null>(null);

  useEffect(() => {
    const savedCart = localStorage.getItem('klimat-cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setCart(parsed);
        } else {
          localStorage.removeItem('klimat-cart');
        }
      } catch {
        // Corrupted storage should not crash the app.
        localStorage.removeItem('klimat-cart');
      }
    }
  }, []);

  useEffect(() => {
    const syncProductOverrides = async () => {
      try {
        const overrides = await fetchProductOverrides();
        const [customProducts, backendCategories] = await Promise.all([
          fetchCustomProducts().catch(() => []),
          fetchCategories().catch(() => []),
        ]);
        const merged = getAllProducts().map((product) => {
          const ov = overrides[product.id];
          if (!ov) return product;
          return {
            ...product,
            ...(typeof ov.price === 'number' ? { price: ov.price } : {}),
            ...(typeof ov.discountPrice === 'number' ? { discountPrice: ov.discountPrice } : {}),
            ...(typeof ov.discountPercent === 'number' ? { discountPercent: ov.discountPercent } : {}),
          };
        });
        const customAsProducts = (customProducts as Product[]).filter((p) => p && p.id);
        const uniqueMap = new Map<string, Product>();
        [...merged, ...customAsProducts].forEach((p) => uniqueMap.set(p.id, p));
        saveProducts(Array.from(uniqueMap.values()));
        if (Array.isArray(backendCategories) && backendCategories.length) {
          saveCategories(backendCategories);
        }
      } catch {
        // API ishlamasa sayt local ma'lumot bilan davom etadi.
      }
    };

    void syncProductOverrides();
  }, []);

  useEffect(() => {
    localStorage.setItem('klimat-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast.success(`${product.name} savatga qo'shildi!`);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    toast.info('Mahsulot olib tashlandi');
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const cartTotal = cart.reduce(
    (sum, item) =>
      sum + (item.product.discountPrice || item.product.price) * item.quantity,
    0
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <Header
          cartCount={cartCount}
          onCartClick={() => setIsCartOpen(true)}
        />
        
        <Routes>
          <Route path="/" element={<HomePage addToCart={addToCart} />} />
          <Route path="/catalog" element={<CatalogPage addToCart={addToCart} />} />
          <Route path="/category/:categoryId" element={<CategoryPage addToCart={addToCart} />} />
          <Route path="/product/:productId" element={<ProductPage addToCart={addToCart} />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>

        <Footer />

        {/* Cart Drawer */}
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsCartOpen(false)}
            />
            <div className="relative w-full max-w-md bg-white shadow-2xl animate-in slide-in-from-right duration-300">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b">
                  <h2 className="text-xl font-bold text-slate-900">Savat</h2>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="flex-1 overflow-auto p-6">
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                      <div className="w-24 h-24 mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                        <svg className="w-12 h-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                      </div>
                      <p className="text-slate-500">Savat bo'sh</p>
                      <p className="text-sm text-slate-400 mt-1">Mahsulot qo'shing</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map(item => (
                        <div
                          key={item.product.id}
                          className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100"
                        >
                          <div className="w-20 h-20 rounded-lg bg-white flex items-center justify-center overflow-hidden">
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                              }}
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-medium text-slate-900 line-clamp-1">{item.product.name}</h3>
                            <p className="text-sm text-slate-500">{item.product.model}</p>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                  className="w-7 h-7 rounded-full bg-white border flex items-center justify-center hover:bg-slate-100"
                                >
                                  -
                                </button>
                                <span className="w-8 text-center font-medium">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                  className="w-7 h-7 rounded-full bg-white border flex items-center justify-center hover:bg-slate-100"
                                >
                                  +
                                </button>
                              </div>
                              <p className="font-semibold text-amber-600">
                                {new Intl.NumberFormat('uz-UZ').format(
                                  (item.product.discountPrice || item.product.price) * item.quantity
                                )} so'm
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="p-6 border-t bg-slate-50">
                    <div className="flex justify-between mb-4">
                      <span className="text-slate-600">Jami:</span>
                      <span className="text-xl font-bold text-slate-900">
                        {new Intl.NumberFormat('uz-UZ').format(cartTotal)} so'm
                      </span>
                    </div>
                    <button
                      disabled={isOrdering}
                      onClick={async () => {
                        if (isOrdering) return;
                        const token = getAuthToken();
                        const me = getCurrentUser();
                        if (!token || !me) {
                          toast.error("Buyurtma uchun avval ro'yxatdan o'ting yoki kiring");
                          setIsCartOpen(false);
                          window.location.href = "/auth?redirect=/";
                          return;
                        }
                        if (me.role !== "customer") {
                          toast.error("Buyurtma berish uchun customer akkaunt bilan kiring");
                          setIsCartOpen(false);
                          window.location.href = "/auth?redirect=/";
                          return;
                        }
                        setIsOrdering(true);
                        try {
                          const created = await createOrder({
                            items: cart.map((item) => ({
                              productId: item.product.id,
                              name: item.product.name,
                              quantity: item.quantity,
                              unitPrice: item.product.discountPrice || item.product.price,
                            })),
                            total: cartTotal,
                            customer: {
                              name: me.fullName,
                              phone: me.phone,
                            },
                            note: 'Website fast checkout',
                            token,
                          });
                          toast.success("Tabriklaymiz! Buyurtmangiz muvaffaqiyatli qabul qilindi");
                          setOrderSuccess({ orderId: created.id });
                        } catch (error) {
                          toast.error(
                            error instanceof Error
                              ? error.message
                              : "Buyurtmada xatolik, qayta urinib ko'ring"
                          );
                          setIsOrdering(false);
                          return;
                        }
                        setIsCartOpen(false);
                        setCart([]);
                        setTimeout(() => {
                          window.location.href = '/thank-you';
                        }, 1400);
                      }}
                      className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg shadow-amber-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isOrdering ? "Buyurtma yuborilmoqda..." : "Buyurtma berish"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {orderSuccess && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
            <div className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl border border-emerald-100 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-1">Tabriklaymiz!</h3>
              <p className="text-slate-600">
                Buyurtmangiz qabul qilindi. Operatorlarimiz tez orada siz bilan bog'lanadi.
              </p>
              {orderSuccess.orderId && (
                <p className="text-xs text-slate-400 mt-3">Order ID: {orderSuccess.orderId}</p>
              )}
            </div>
          </div>
        )}

        <Toaster position="top-center" richColors />
      </div>
    </Router>
  );
}

export default App;
