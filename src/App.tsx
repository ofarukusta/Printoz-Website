import { ShoppingCart, Package, Facebook, Instagram, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import ProductCard from './components/ProductCard';
import Hero from './components/Hero';
import Footer from './components/Footer';
import LanguageSwitcher from './components/LanguageSwitcher';

const products = [
  {
    id: 1,
    name: 'Soft Saksı',
    price: 100,
    image: '/products/saksı.jpeg',
    shopierLink: 'https://www.shopier.com/36182617'
  },
  {
    id: 2,
    name: 'The Walking Dead Rick Grimes',
    price: 350,
    image: '/products/twd.jpeg',
    shopierLink: 'https://www.shopier.com/36182593'
  },
  {
    id: 3,
    name: 'Yılbaşı Ağacı',
    price: 350,
    image: '/products/yilbasi.jpeg',
    shopierLink: 'https://www.shopier.com/36182559'
  },
  {
    id: 4,
    name: 'Minion Anahtarlık',
    price: 55,
    image: '/products/minion.jpeg',
    shopierLink: 'https://www.shopier.com/36182506'
  },
  {
    id: 5,
    name: 'Pikachu Anahtarlık',
    price: 55,
    image: '/products/pika.jpeg',
    shopierLink: 'https://www.shopier.com/36182476'
  },
  {
    id: 6,
    name: 'Hareketli Rakun Anahtarlık',
    price: 55,
    image: '/products/rakun.jpeg',
    shopierLink: 'https://www.shopier.com/36182444'
  },
  {
    id: 7,
    name: 'Straw Hat Anahtarlık',
    price: 55,
    image: '/products/straw.jpeg',
    shopierLink: 'https://www.shopier.com/36182407'
  },
  {
    id: 8,
    name: 'Yıldız Anahtarlık',
    price: 45,
    image: '/products/yildiz.jpeg',
    shopierLink: 'https://www.shopier.com/36182338'
  },
  {
    id: 9,
    name: 'Hareketli Fil Anahtarlık',
    price: 55,
    image: '/products/fil.jpeg',
    shopierLink: 'https://www.shopier.com/36182293'
  },
  {
    id: 10,
    name: 'Hareketli Balık Anahtarlık',
    price: 55,
    image: '/products/balik.jpeg',
    shopierLink: 'https://www.shopier.com/36182244'
  },
  {
    id: 11,
    name: 'Hareketli Ördek Anahtarlık',
    price: 55,
    image: '/products/ordek.jpeg',
    shopierLink: 'https://www.shopier.com/36182184'
  },
  {
    id: 12,
    name: 'Tatlış Panda Anahtarlık (Hareketli)',
    price: 55,
    image: '/products/panda.jpeg',
    shopierLink: 'https://www.shopier.com/36182146'
  },
  {
    id: 13,
    name: 'Hareketli Dolphin Anahtarlık',
    price: 55,
    image: '/products/dolphin.jpeg',
    shopierLink: 'https://www.shopier.com/36182103'
  },
  {
    id: 14,
    name: 'F1 2025 Takvimi',
    price: 375,
    image: '/products/f1.jpeg',
    shopierLink: 'https://www.shopier.com/35920730'
  }
];

function App() {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);
  
  // Sayfa başına ürün sayısı: Hem mobilde hem PC'de 12
  const itemsPerPage = 12;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  
  // Mevcut sayfadaki ürünleri hesapla
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = products.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    // Ürünler bölümünün başına git (header yüksekliği kadar offset)
    setTimeout(() => {
      const productsSection = document.getElementById('products');
      if (productsSection) {
        const headerHeight = 80; // Header yüksekliği
        const elementPosition = productsSection.offsetTop;
        const offsetPosition = elementPosition - headerHeight;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src="/logos/logos.png" alt="Printoz Logo" className="w-8 h-8 object-contain" />
            <span className="text-xl md:text-2xl font-bold text-gray-900">{t('header.title')}</span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <LanguageSwitcher />
            <a href="#about" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              {t('header.nav.about')}
            </a>
            <a
              href="https://www.shopier.com/printoz3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors shadow-md hover:shadow-lg"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>{t('header.nav.store')}</span>
            </a>
          </div>
          <div className="md:hidden flex items-center space-x-3">
            <LanguageSwitcher />
            <a
              href="https://www.shopier.com/printoz3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 bg-orange-600 text-white px-3 py-2 rounded-lg hover:bg-orange-700 transition-colors shadow-md"
            >
              <ShoppingCart className="w-4 h-4" />
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <Hero />

      {/* Products Section */}
      <section id="products" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t('products.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t('products.subtitle')}
          </p>
        </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-6xl mx-auto">
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Sayfalama */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-12 space-x-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Önceki</span>
            </button>

            <div className="flex space-x-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-orange-600 text-white'
                      : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <span className="hidden sm:inline">Sonraki</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {t('about.title')}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {t('about.description')}
            </p>
            <div className="flex justify-center space-x-6">
              <a href="https://www.shopier.com/printoz3D" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-orange-600 transition-colors">
                <ShoppingCart className="w-6 h-6" />
              </a>
              <a href="https://www.instagram.com/printoz3d?igsh=MTc3YWt4dWQ2YWt4Zw==" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-orange-600 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="mailto:info@printoz.com" className="text-gray-600 hover:text-orange-600 transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
