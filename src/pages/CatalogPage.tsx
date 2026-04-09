import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, ChevronDown, ShoppingCart, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getAllCategories, getAllProducts, formatPrice, type Product } from '@/data/products';

interface CatalogPageProps {
  addToCart: (product: Product) => void;
}

export default function CatalogPage({ addToCart }: CatalogPageProps) {
  const categories = getAllCategories();
  const [searchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange] = useState<[number, number]>([0, 20000000]);
  const [sortBy, setSortBy] = useState<string>('default');
  const [searchQuery, setSearchQuery] = useState('');

  const showDiscountOnly = searchParams.get('discount') === 'true';

  const filteredProducts = useMemo(() => {
    let result = [...getAllProducts()];

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by discount
    if (showDiscountOnly) {
      result = result.filter(p => p.discountPrice);
    }

    // Filter by price
    result = result.filter(p => {
      const price = p.discountPrice || p.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.model.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [selectedCategory, showDiscountOnly, priceRange, sortBy, searchQuery]);

  return (
    <main className="pt-24 lg:pt-28 pb-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <Link to="/" className="hover:text-amber-600 transition-colors">Bosh sahifa</Link>
          <span>/</span>
          <span className="text-slate-900">Katalog</span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
            {showDiscountOnly ? 'Chegirmali mahsulotlar' : 'Mahsulot katalogi'}
          </h1>
          <p className="text-slate-600">
            {filteredProducts.length} ta mahsulot topildi
          </p>
        </div>

        {/* Filters & Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Input
              type="text"
              placeholder="Mahsulot qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-slate-500" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="all">Barcha kategoriyalar</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <ChevronDown className="w-5 h-5 text-slate-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="default">Saralash</option>
              <option value="price-asc">Narx: arzondan qimmatga</option>
              <option value="price-desc">Narx: qimmatdan arzonga</option>
              <option value="name">Nom bo'yicha</option>
            </select>
          </div>

          {/* View Mode */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-amber-600' : 'text-slate-500'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-amber-600' : 'text-slate-500'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Products */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
              <svg className="w-12 h-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Mahsulot topilmadi</h3>
            <p className="text-slate-500">Boshqa qidiruv parametrlarini sinab ko'ring</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            : 'space-y-4'
          }>
            {filteredProducts.map((product) => (
              viewMode === 'grid' ? (
                <ProductGridCard key={product.id} product={product} addToCart={addToCart} />
              ) : (
                <ProductListCard key={product.id} product={product} addToCart={addToCart} />
              )
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function ProductGridCard({ product, addToCart }: { product: Product; addToCart: (product: Product) => void }) {
  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer"
      onClick={() => {
        window.location.href = `/product/${product.id}`;
      }}
    >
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

      <div className="p-5">
        <p className="text-xs text-slate-500 mb-1">{product.subcategory}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-slate-900 mb-2 line-clamp-1 group-hover:text-amber-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-slate-500 mb-4 line-clamp-2">{product.description}</p>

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
  );
}

function ProductListCard({ product, addToCart }: { product: Product; addToCart: (product: Product) => void }) {
  return (
    <div
      className="group flex flex-col sm:flex-row gap-6 bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer"
      onClick={() => {
        window.location.href = `/product/${product.id}`;
      }}
    >
      <Link to={`/product/${product.id}`} className="relative w-full sm:w-48 h-48 flex-shrink-0 overflow-hidden rounded-xl bg-slate-50">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/placeholder-product.jpg';
          }}
        />
        {product.discountPercent && (
          <div className="absolute top-2 left-2 px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
            -{product.discountPercent}%
          </div>
        )}
      </Link>

      <div className="flex-1 flex flex-col">
        <div className="flex-1">
          <p className="text-xs text-slate-500 mb-1">{product.subcategory}</p>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-semibold text-lg text-slate-900 mb-2 group-hover:text-amber-600 transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-slate-500 mb-4 line-clamp-2">{product.description}</p>

          {/* Quick Specs */}
          <div className="flex flex-wrap gap-2 mb-4">
            {product.specs.slice(0, 3).map((spec, idx) => (
              <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                {spec.label}: {spec.value}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {product.discountPrice ? (
              <>
                <span className="text-2xl font-bold text-amber-600">
                  {formatPrice(product.discountPrice)} so'm
                </span>
                <span className="text-sm text-slate-400 line-through">
                  {formatPrice(product.price)} so'm
                </span>
              </>
            ) : (
              <span className="text-2xl font-bold text-slate-900">
                {formatPrice(product.price)} so'm
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <Link to={`/product/${product.id}`}>
              <Button variant="outline" className="border-slate-200 text-slate-700 hover:bg-slate-50">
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
              <ShoppingCart className="w-4 h-4 mr-2" />
              Savatga
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
