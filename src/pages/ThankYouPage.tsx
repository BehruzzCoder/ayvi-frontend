import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Phone, Mail, Clock, MapPin, ArrowRight, Sparkles, Gift, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/siteConfig';

export default function ThankYouPage() {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="pt-24 lg:pt-28 pb-20 min-h-screen">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-20px`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                backgroundColor: ['#fbbf24', '#f59e0b', '#ef4444', '#10b981', '#3b82f6'][Math.floor(Math.random() * 5)],
                width: `${8 + Math.random() * 8}px`,
                height: `${8 + Math.random() * 8}px`,
                borderRadius: Math.random() > 0.5 ? '50%' : '0',
              }}
            />
          ))}
        </div>
      )}

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Success Card */}
          <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden mb-8">
            {/* Top Decoration */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />
            
            {/* Confetti Background */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-10 left-10 w-20 h-20 bg-amber-500 rounded-full" />
              <div className="absolute top-20 right-20 w-16 h-16 bg-red-500 rounded-full" />
              <div className="absolute bottom-20 left-20 w-24 h-24 bg-green-500 rounded-full" />
            </div>

            <div className="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
              {/* Success Icon */}
              <div className="relative inline-block mb-8">
                <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center shadow-xl shadow-green-500/30 animate-bounce">
                  <Check className="w-12 h-12 lg:w-16 lg:h-16 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center animate-pulse">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -bottom-2 -left-2 w-10 h-10 rounded-full bg-red-400 flex items-center justify-center animate-pulse delay-150">
                  <Heart className="w-5 h-5 text-white" />
                </div>
              </div>

              <h1 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">
                Rahmat sizga!
              </h1>
              <p className="text-lg lg:text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                Bizni tanlaganingiz uchun chin dildan minnatdormiz! 
                Sizning buyurtmangiz muvaffaqiyatli qabul qilindi.
              </p>

              {/* Order Info */}
              <div className="bg-slate-50 rounded-2xl p-6 lg:p-8 mb-8 max-w-xl mx-auto">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Gift className="w-5 h-5 text-amber-500" />
                  <span className="font-semibold text-slate-900">Sizga sovg'alar:</span>
                </div>
                <ul className="space-y-3 text-left">
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-slate-600">Bepul yetkazib berish</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-slate-600">3 yil kafolat</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-slate-600">Professional o'rnatish</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-slate-600">24/7 qo'llab-quvvatlash</span>
                  </li>
                </ul>
              </div>

              {/* Next Steps */}
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="p-6 bg-amber-50 rounded-2xl">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Qo'ng'iroq</h3>
                  <p className="text-sm text-slate-600">Tez orada siz bilan bog'lanamiz</p>
                </div>
                <div className="p-6 bg-blue-50 rounded-2xl">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Yetkazib berish</h3>
                  <p className="text-sm text-slate-600">1-3 kun ichida yetkazib beramiz</p>
                </div>
                <div className="p-6 bg-green-50 rounded-2xl">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">O'rnatish</h3>
                  <p className="text-sm text-slate-600">Bepul o'rnatish va sozlash</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/catalog">
                  <Button size="lg" className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-amber-500/25">
                    Davom etish
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <a href={`tel:${siteConfig.phone}`}>
                  <Button size="lg" variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-6 text-lg rounded-xl">
                    <Phone className="w-5 h-5 mr-2" />
                    Qo'ng'iroq qilish
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                <Phone className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Telefon</p>
                <p className="font-semibold text-slate-900">{siteConfig.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Email</p>
                <p className="font-semibold text-slate-900">{siteConfig.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Manzil</p>
                <p className="font-semibold text-slate-900">Toshkent, Uzbekistan</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS for confetti animation */}
      <style>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti linear forwards;
        }
      `}</style>
    </main>
  );
}
