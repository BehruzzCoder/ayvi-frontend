import { useState, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ShoppingCart, Play, Pause, Volume2, VolumeX, ChevronLeft, ChevronRight, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getProductById, getAllProducts, formatPrice, type Product } from '@/data/products';
import { siteConfig } from '@/lib/siteConfig';
import { toast } from 'sonner';

interface ProductPageProps {
  addToCart: (product: Product) => void;
}

export default function ProductPage({ addToCart }: ProductPageProps) {
  const { productId } = useParams<{ productId: string }>();
  const product = getProductById(productId || '');
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!product) {
    return (
      <main className="pt-24 lg:pt-28 pb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Mahsulot topilmadi</h1>
          <Link to="/catalog">
            <Button>Katalogga qaytish</Button>
          </Link>
        </div>
      </main>
    );
  }

  const relatedProducts = getAllProducts()
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} savatga qo'shildi!`);
  };

  return (
    <main className="pt-24 lg:pt-28 pb-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <Link to="/" className="hover:text-amber-600 transition-colors">Bosh sahifa</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-amber-600 transition-colors">Katalog</Link>
          <span>/</span>
          <Link to={`/category/${product.category}`} className="hover:text-amber-600 transition-colors">
            {product.subcategory}
          </Link>
          <span>/</span>
          <span className="text-slate-900">{product.name}</span>
        </nav>

        {/* Product Header */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Images & Video */}
          <div className="space-y-4">
            {/* Main Image/Video */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100">
              {isPlaying && product.videoUrl ? (
                <div className="relative w-full h-full">
                  <video
                    ref={videoRef}
                    src={product.videoUrl}
                    className="w-full h-full object-cover"
                    loop
                    muted={isMuted}
                    onEnded={() => setIsPlaying(false)}
                  />
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <button
                      onClick={toggleMute}
                      className="w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-white transition-colors"
                    >
                      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={toggleVideo}
                      className="w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <Pause className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src={product.images[currentImageIndex]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/placeholder-product.jpg';
                    }}
                  />
                  
                  {/* Image Navigation */}
                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  {/* Video Button */}
                  {product.videoUrl && (
                    <button
                      onClick={toggleVideo}
                      className="absolute bottom-4 right-4 w-14 h-14 rounded-full bg-amber-500 flex items-center justify-center hover:bg-amber-600 transition-colors shadow-lg"
                    >
                      <Play className="w-6 h-6 text-white ml-1" />
                    </button>
                  )}
                </>
              )}

              {/* Badges */}
              {product.discountPercent && (
                <div className="absolute top-4 left-4 px-4 py-2 bg-red-500 text-white font-bold rounded-full">
                  -{product.discountPercent}%
                </div>
              )}
              {product.badge && !product.discountPercent && (
                <div className="absolute top-4 left-4 px-4 py-2 bg-amber-500 text-white font-bold rounded-full">
                  {product.badge}
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentImageIndex(idx);
                    setIsPlaying(false);
                  }}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    currentImageIndex === idx && !isPlaying
                      ? 'border-amber-500'
                      : 'border-transparent hover:border-slate-300'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} - ${idx + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/placeholder-thumb.jpg';
                    }}
                  />
                </button>
              ))}
              {product.videoUrl && (
                <button
                  onClick={() => setIsPlaying(true)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors flex items-center justify-center bg-slate-100 ${
                    isPlaying ? 'border-amber-500' : 'border-transparent hover:border-slate-300'
                  }`}
                >
                  <Play className="w-8 h-8 text-slate-500" />
                </button>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-slate-500 mb-2">{product.subcategory}</p>
              <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
                {product.name}
              </h1>
              <p className="text-lg text-slate-600">Model: {product.model}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-slate-600">4.9 (128 ta sharh)</span>
            </div>

            {/* Price */}
            <div className="p-6 bg-slate-50 rounded-2xl">
              <div className="flex items-baseline gap-4 mb-4">
                {product.discountPrice ? (
                  <>
                    <span className="text-4xl font-bold text-amber-600">
                      {formatPrice(product.discountPrice)} so'm
                    </span>
                    <span className="text-xl text-slate-400 line-through">
                      {formatPrice(product.price)} so'm
                    </span>
                    <span className="px-3 py-1 bg-red-100 text-red-600 text-sm font-bold rounded-full">
                      Tejash: {formatPrice(product.price - product.discountPrice)} so'm
                    </span>
                  </>
                ) : (
                  <span className="text-4xl font-bold text-slate-900">
                    {formatPrice(product.price)} so'm
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className={product.inStock ? 'text-green-600' : 'text-red-600'}>
                  {product.inStock ? 'Sotuvda mavjud' : 'Sotuvda yo\'q'}
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <Button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  size="lg"
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white py-6 text-lg rounded-xl shadow-lg shadow-amber-500/25"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Savatga qo'shish
                </Button>
              </div>
              <div className="flex flex-wrap gap-3 mt-3">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg border border-green-300 text-green-700 hover:bg-green-50 text-sm font-medium transition-colors"
                >
                  WhatsApp orqali buyurtma
                </a>
                <a
                  href={siteConfig.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg border border-sky-300 text-sky-700 hover:bg-sky-50 text-sm font-medium transition-colors"
                >
                  Telegram orqali bog'lanish
                </a>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-200">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Truck className="w-4 h-4 text-amber-500" />
                  Bepul yetkazib berish
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Shield className="w-4 h-4 text-amber-500" />
                  {product.warranty} kafolat
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <RotateCcw className="w-4 h-4 text-amber-500" />
                  14 kun qaytarish
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Check className="w-4 h-4 text-amber-500" />
                  Rasmiy kafolat
                </div>
              </div>
            </div>

            {/* Short Description */}
            <p className="text-slate-600 leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="specs" className="mb-12">
          <TabsList className="w-full justify-start bg-slate-100 p-1 rounded-xl mb-6">
            <TabsTrigger value="specs" className="rounded-lg px-6 py-3">Texnik xususiyatlar</TabsTrigger>
            <TabsTrigger value="parts" className="rounded-lg px-6 py-3">Ehtiyot qismlar</TabsTrigger>
            <TabsTrigger value="features" className="rounded-lg px-6 py-3">Xususiyatlar</TabsTrigger>
            <TabsTrigger value="description" className="rounded-lg px-6 py-3">Tavsif</TabsTrigger>
          </TabsList>

          <TabsContent value="specs" className="mt-0">
            {product.specs.length > 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <table className="w-full">
                  <tbody>
                    {product.specs.map((spec, idx) => (
                      <tr key={idx} className="border-b border-slate-100 last:border-0">
                        <td className="px-6 py-4 bg-slate-50 w-1/3 font-medium text-slate-700">
                          {spec.label}
                        </td>
                        <td className="px-6 py-4 text-slate-900">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 text-slate-500">
                Texnik xususiyatlar hali kiritilmagan.
              </div>
            )}
          </TabsContent>

          <TabsContent value="parts" className="mt-0">
            {product.parts.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4">
                {product.parts.map((part, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-slate-200 hover:border-amber-300 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">{idx + 1}. {part.name}</h3>
                      <p className="text-sm text-slate-600">{part.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 text-slate-500">
                Ehtiyot qismlar hali kiritilmagan.
              </div>
            )}
          </TabsContent>

          <TabsContent value="features" className="mt-0">
            {product.features.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4">
                {product.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-slate-200"
                  >
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-slate-900">{idx + 1}. {feature}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 text-slate-500">
                Xususiyatlar hali kiritilmagan.
              </div>
            )}
          </TabsContent>

          <TabsContent value="description" className="mt-0">
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <p className="text-slate-600 leading-relaxed text-lg">
                {product.fullDescription || product.description || "Tavsif hali kiritilmagan."}
              </p>
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">O'xshash mahsulotlar</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <div
                  key={relatedProduct.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
                >
                  <Link to={`/product/${relatedProduct.id}`} className="relative block aspect-square overflow-hidden bg-slate-50">
                    <img
                      src={relatedProduct.images[0]}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/placeholder-product.jpg';
                      }}
                    />
                    {relatedProduct.discountPercent && (
                      <div className="absolute top-4 left-4 px-3 py-1 bg-red-500 text-white text-sm font-bold rounded-full">
                        -{relatedProduct.discountPercent}%
                      </div>
                    )}
                  </Link>

                  <div className="p-5">
                    <Link to={`/product/${relatedProduct.id}`}>
                      <h3 className="font-semibold text-slate-900 mb-2 line-clamp-1 group-hover:text-amber-600 transition-colors">
                        {relatedProduct.name}
                      </h3>
                    </Link>

                    <div className="flex items-center gap-2">
                      {relatedProduct.discountPrice ? (
                        <>
                          <span className="text-lg font-bold text-amber-600">
                            {formatPrice(relatedProduct.discountPrice)} so'm
                          </span>
                          <span className="text-sm text-slate-400 line-through">
                            {formatPrice(relatedProduct.price)} so'm
                          </span>
                        </>
                      ) : (
                        <span className="text-lg font-bold text-slate-900">
                          {formatPrice(relatedProduct.price)} so'm
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
