import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Send, Youtube } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    products: [
      { name: 'Air Fryerlar', href: '/category/air-fryers' },
      { name: 'Konditsionerlar', href: '/category/air-conditioners' },
      { name: 'Muzlatgichlar', href: '/category/refrigerators' },
      { name: 'Kir yuvish mashinalari', href: '/category/washing-machines' },
      { name: 'Oshxona jihozlari', href: '/category/kitchen' },
    ],
    company: [
      { name: 'Biz haqimizda', href: '/#about' },
      { name: 'Kontaktlar', href: '/#contact' },
      { name: 'Yetkazib berish', href: '#delivery' },
      { name: 'Kafolat', href: '#warranty' },
      { name: 'Blog', href: '#blog' },
    ],
    support: [
      { name: 'Yordam markazi', href: '#help' },
      { name: "Tez-tez so'raladigan savollar", href: '#faq' },
      { name: 'Qaytarish siyosati', href: '#returns' },
      { name: "Xizmat ko'rsatish", href: '#service' },
    ],
  };

  return (
    <footer id="contact" className="bg-slate-900 text-slate-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">KH</span>
              </div>
              <div>
                <h2 className="font-bold text-xl text-white">Klimat Haus</h2>
                <p className="text-sm text-slate-400">AIWA rasmiy dileri</p>
              </div>
            </Link>
            <p className="text-slate-400 mb-6 max-w-sm">
              Klimat Haus - O'zbekistonda AIWA maishiy texnikalarining rasmiy dileri. 
              70 yillik Yapon sifati va ishonchi.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={siteConfig.telegramUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 transition-colors">
                <Send className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-white mb-4">Mahsulotlar</h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-slate-400 hover:text-amber-500 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">Kompaniya</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-slate-400 hover:text-amber-500 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4">Aloqa</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 mt-0.5" />
                <span className="text-slate-400">
                  Toshkent sh., Mirzo-Ulug'bek tumani,
                  <br />
                  Mustaqillik shoh ko'chasi, 15
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500" />
                <a className="text-slate-400 hover:text-amber-500 transition-colors" href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-500" />
                <a className="text-slate-400 hover:text-amber-500 transition-colors" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-500" />
                <span className="text-slate-400">Du-Sha: 9:00 - 20:00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} Klimat Haus. Barcha huquqlar himoyalangan.
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-500">
              <Link to="#" className="hover:text-amber-500 transition-colors">
                Maxfiylik siyosati
              </Link>
              <Link to="#" className="hover:text-amber-500 transition-colors">
                Foydalanish shartlari
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
