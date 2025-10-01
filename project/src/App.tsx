import { ShoppingCart, Package, Facebook, Instagram, Mail } from 'lucide-react';
import ProductCard from './components/ProductCard';
import Hero from './components/Hero';
import Footer from './components/Footer';

const products = [
  {
    id: 1,
    name: 'Soft Saksı',
    price: 100,
    image: '/saksı.jpeg',
    shopierLink: 'https://www.shopier.com/printoz3D'
  },
  {
    id: 2,
    name: 'Pikachu Anahtarlık',
    price: 100,
    image: '/pika.jpeg',
    shopierLink: 'https://www.shopier.com/printoz3D'
  },
  {
    id: 3,
    name: 'The Walking Dead Rick Grimes',
    price: 100,
    image: '/twd.jpeg',
    shopierLink: 'https://www.shopier.com/printoz3D'
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Package className="w-8 h-8 text-orange-600" />
            <span className="text-2xl font-bold text-gray-900">Printöz</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="#products" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Ürünler
            </a>
            <a href="#about" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
              Hakkımızda
            </a>
            <a
              href="https://www.shopier.com/printoz3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors shadow-md hover:shadow-lg"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Mağaza</span>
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
            3D Baskı Ürünlerimiz
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Yüksek kaliteli 3D baskı teknolojisi ile tasarlanan benzersiz ürünlerimizi keşfedin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Hakkımızda
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              Printöz olarak, 3D baskı teknolojisinin sınırlarını zorlayarak benzersiz ve kaliteli ürünler tasarlıyoruz.
              Her bir ürünümüz özenle tasarlanmış ve yüksek kaliteli malzemelerle üretilmiştir.
              Hayal gücünüzü gerçeğe dönüştürüyoruz.
            </p>
            <div className="flex justify-center space-x-6">
              <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 transition-colors">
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
