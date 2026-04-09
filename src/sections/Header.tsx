import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Phone, Search, ChevronDown } from 'lucide-react';
import { getAllCategories } from '@/data/products';
import { siteConfig } from '@/lib/siteConfig';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  const categories = getAllCategories();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCatalogOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Bosh sahifa', href: '/' },
    { name: 'Katalog', href: '/catalog', hasDropdown: true },
    { name: 'Chegirmalar', href: '/catalog?discount=true' },
    { name: 'Biz haqimizda', href: '/#about' },
    { name: 'Aloqa', href: '/#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-200/50'
          : 'bg-transparent'
      }`}
    >
      {/* Top Bar */}
      <div className={`transition-all duration-300 ${isScrolled ? 'h-0 overflow-hidden' : 'h-10 bg-slate-900'}`}>
        <div className="container mx-auto px-4 h-full flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone className="w-3 h-3" />
              {siteConfig.phone}
            </span>
            <span>Du-Sha: 9:00 - 20:00</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/admin" className="hover:text-white transition-colors">Admin</Link>
            <span className="text-slate-700">|</span>
            <span>Toshkent</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <span className="text-white font-bold text-lg lg:text-xl">KH</span>
            </div>
            <div className="hidden sm:block">
              <h1 className={`font-bold text-lg lg:text-xl transition-colors ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
                Klimat Haus
              </h1>
              <p className={`text-xs transition-colors ${isScrolled ? 'text-slate-500' : 'text-slate-600'}`}>
                AIWA rasmiy dileri
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                {link.hasDropdown ? (
                  <div
                    className="relative"
                    onMouseEnter={() => setIsCatalogOpen(true)}
                    onMouseLeave={() => setIsCatalogOpen(false)}
                  >
                    <Link
                      to={link.href}
                      className={`flex items-center gap-1 font-medium transition-colors ${
                        isScrolled ? 'text-slate-700 hover:text-amber-600' : 'text-slate-700 hover:text-amber-600'
                      }`}
                    >
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${isCatalogOpen ? 'rotate-180' : ''}`} />
                    </Link>
                    
                    {/* Catalog Dropdown */}
                    {isCatalogOpen && (
                      <div className="absolute top-full left-0 pt-2 w-64">
                        <div className="bg-white rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                          {categories.map((cat) => (
                            <Link
                              key={cat.id}
                              to={`/category/${cat.id}`}
                              className="flex items-center gap-3 px-4 py-3 hover:bg-amber-50 transition-colors border-b border-slate-50 last:border-0"
                            >
                              <span className="text-sm font-medium text-slate-700">{cat.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : link.href.startsWith('/#') ? (
                  <a
                    href={link.href}
                    className={`font-medium transition-colors ${
                      isScrolled ? 'text-slate-700 hover:text-amber-600' : 'text-slate-700 hover:text-amber-600'
                    }`}
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    to={link.href}
                    className={`font-medium transition-colors ${
                      isScrolled ? 'text-slate-700 hover:text-amber-600' : 'text-slate-700 hover:text-amber-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 lg:gap-4">
            <button className={`p-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-slate-100' : 'hover:bg-white/50'}`}>
              <Search className={`w-5 h-5 ${isScrolled ? 'text-slate-700' : 'text-slate-700'}`} />
            </button>
            
            <button
              onClick={onCartClick}
              className={`relative p-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-slate-100' : 'hover:bg-white/50'}`}
            >
              <ShoppingCart className={`w-5 h-5 ${isScrolled ? 'text-slate-700' : 'text-slate-700'}`} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-in zoom-in duration-200">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-700" />
              ) : (
                <Menu className="w-6 h-6 text-slate-700" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 animate-in slide-in-from-top duration-200">
          <nav className="container mx-auto px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block py-3 px-4 text-slate-700 font-medium hover:bg-amber-50 hover:text-amber-600 rounded-lg transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="px-4 text-sm text-slate-500 mb-2">Kategoriyalar</p>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.id}`}
                  className="block py-2 px-4 text-slate-600 hover:bg-amber-50 hover:text-amber-600 rounded-lg transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
