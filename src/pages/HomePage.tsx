import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Star, Shield, Truck, Headphones, Check, Play, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAllCategories, getFeaturedProducts, getDiscountedProducts, formatPrice, type Product } from '@/data/products';
import { siteConfig } from '@/lib/siteConfig';

interface HomePageProps {
  addToCart: (product: Product) => void;
}

export default function HomePage({ addToCart }: HomePageProps) {
  const categories = getAllCategories();
  const featuredProducts = getFeaturedProducts();
  const discountedProducts = getDiscountedProducts();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-amber-50/30 to-white" />
        <div className="absolute inset-0 bg-[url('/images/hero-pattern.svg')] opacity-5" />
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-amber-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
                <Star className="w-4 h-4 fill-amber-500" />
                AIWA rasmiy dileri O'zbekistonda
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Yapon sifati va
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">
                  zamonaviy texnologiya
                </span>
              </h1>
              
              <p className="text-lg text-slate-600 max-w-lg">
                Klimat Haus - AIWA maishiy texnikalarining O'zbekistondagi rasmiy dileri. 
                70 yillik tajriba va Yapon sifati kafolati.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/catalog">
                  <Button size="lg" className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-amber-500/25">
                    Katalog
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <a href="#about">
                  <Button size="lg" variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-100 px-8 py-6 text-lg rounded-xl">
                    Batafsil
                  </Button>
                </a>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-4">
                <div>
                  <p className="text-3xl font-bold text-slate-900">70+</p>
                  <p className="text-sm text-slate-500">Yillik tajriba</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">50+</p>
                  <p className="text-sm text-slate-500">Mahsulot turi</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">3 yil</p>
                  <p className="text-sm text-slate-500">Kafolat</p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-in fade-in slide-in-from-right duration-700 delay-200">
              <div className="relative aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-blue-500/10 rounded-3xl transform rotate-3" />
                <img
                  src="/images/hero-product.png"
                  alt="AIWA Products"
                  className="relative w-full h-full object-contain rounded-3xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/placeholder-hero.jpg';
                  }}
                />
                
                {/* Floating Cards */}
                <div className="absolute -left-8 top-1/4 bg-white rounded-xl shadow-xl p-4 animate-bounce">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Sifat kafolati</p>
                      <p className="text-xs text-slate-500">Yapon texnologiyasi</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-4 bottom-1/4 bg-white rounded-xl shadow-xl p-4 animate-pulse">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                      <Star className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">4.9/5</p>
                      <p className="text-xs text-slate-500">Mijozlar bahosi</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: 'Bepul yetkazib berish', desc: 'Toshkent bo\'ylab' },
              { icon: Shield, title: '3 yil kafolat', desc: 'Barcha mahsulotlarga' },
              { icon: Headphones, title: '24/7 qo\'llab-quvvatlash', desc: 'Mijozlar xizmati' },
              { icon: Star, title: 'Rasmiy diler', desc: 'AIWA O\'zbekistonda' },
            ].map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-6 rounded-2xl bg-slate-50 hover:bg-amber-50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center group-hover:bg-amber-500 transition-colors">
                  <feature.icon className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{feature.title}</p>
                  <p className="text-sm text-slate-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Kategoriyalar
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              AIWA maishiy texnikalarining keng assortimenti. Har bir uy uchun optimal yechimlar.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="group relative overflow-hidden rounded-2xl aspect-square bg-gradient-to-br from-slate-100 to-slate-50 hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/placeholder-category.jpg';
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-semibold text-white">{category.name}</h3>
                  <p className="text-xs text-slate-300 line-clamp-1">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
                Tavsiya etamiz
              </h2>
              <p className="text-slate-600">Eng mashhur AIWA mahsulotlari</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scroll('left')}
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-amber-50 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-amber-50 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Discount Products */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-medium mb-4">
              <Star className="w-4 h-4 fill-red-500" />
              Chegirmalar
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Maxsus takliflar
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Chegirmadagi mahsulotlar. Cheklangan vaqt uchun maxsus narxlar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {discountedProducts.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} featured />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Nima uchun AIWA?
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">70 yillik tajriba</h3>
                    <p className="text-slate-400">1951-yildan beri Yaponiyada ishlab chiqarilayotgan sifatli texnika.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Zamonaviy texnologiya</h3>
                    <p className="text-slate-400">Eng so'nggi Yapon texnologiyalari va innovatsion yechimlar.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Energiya tejamkorligi</h3>
                    <p className="text-slate-400">A++ dan A+++ gacha energiya samaradorligi klassi.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Kafolat va xizmat</h3>
                    <p className="text-slate-400">3 yilgacha kafolat va professional xizmat ko'rsatish.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden bg-slate-800">
                <img
                  src="/images/about-aiwa.jpg"
                  alt="AIWA Factory"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/placeholder-video.jpg';
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 rounded-full bg-amber-500 flex items-center justify-center hover:bg-amber-600 transition-colors shadow-xl">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-500 to-amber-600">
            <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
            <div className="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Hozir buyurtma bering!
              </h2>
              <p className="text-amber-100 max-w-2xl mx-auto mb-8">
                Bepul yetkazib berish va o'rnatish. 3 yil kafolat. 
                O'zbekistoning barcha hududlariga yetkazib berish.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/catalog">
                  <Button size="lg" className="bg-white text-amber-600 hover:bg-amber-50 px-8 py-6 text-lg rounded-xl">
                    Katalog ko'rish
                  </Button>
                </Link>
                <a href={`tel:${siteConfig.phone}`}>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl">
                    Qo'ng'iroq qilish
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProductCard({ product, addToCart, featured = false }: { 
  product: Product; 
  addToCart: (product: Product) => void;
  featured?: boolean;
}) {
  return (
    <div className={`flex-shrink-0 ${featured ? 'w-full' : 'w-80'} snap-start`}>
      <div
        className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer"
        onClick={() => {
          window.location.href = `/product/${product.id}`;
        }}
      >
        {/* Image */}
        <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-slate-50">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/placeholder-product.jpg';
            }}
          />
          {product.discountPercent && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-red-500 text-white text-sm font-bold rounded-full">
              -{product.discountPercent}%
            </div>
          )}
          {product.badge && !product.discountPercent && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-white text-sm font-bold rounded-full">
              {product.badge}
            </div>
          )}
          {product.videoUrl && (
            <div className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center">
              <Play className="w-4 h-4 text-slate-700 ml-0.5" />
            </div>
          )}
        </Link>

        {/* Content */}
        <div className="p-5">
          <p className="text-xs text-slate-500 mb-1">{product.subcategory}</p>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-semibold text-slate-900 mb-2 line-clamp-1 group-hover:text-amber-600 transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-slate-500 mb-4 line-clamp-2">{product.description}</p>

          {/* Price */}
          <div className="flex items-center gap-2 mb-4">
            {product.discountPrice ? (
              <>
                <span className="text-xl font-bold text-amber-600">
                  {formatPrice(product.discountPrice)} so'm
                </span>
                <span className="text-sm text-slate-400 line-through">
                  {formatPrice(product.price)} so'm
                </span>
              </>
            ) : (
              <span className="text-xl font-bold text-slate-900">
                {formatPrice(product.price)} so'm
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Link to={`/product/${product.id}`} className="flex-1">
              <Button variant="outline" className="w-full border-slate-200 text-slate-700 hover:bg-slate-50">
                Batafsil
              </Button>
            </Link>
            <Button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addToCart(product);
              }}
              className="bg-amber-500 hover:bg-amber-600 text-white"
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
