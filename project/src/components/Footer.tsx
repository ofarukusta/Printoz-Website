import { Package, Heart } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Package className="w-8 h-8 text-orange-600" />
              <span className="text-2xl font-bold">Printöz</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              3D baskı teknolojisi ile benzersiz ürünler tasarlıyor ve üretiyoruz.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2">
              <li>
                <a href="#products" className="text-gray-400 hover:text-orange-600 transition-colors">
                  Ürünler
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-orange-600 transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a
                  href="https://www.shopier.com/printoz3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-orange-600 transition-colors"
                >
                  Mağaza
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">İletişim</h3>
            <p className="text-gray-400 mb-2">
              Sorularınız için bizimle iletişime geçin
            </p>
            <a
              href="mailto:info@printoz.com"
              className="text-orange-600 hover:text-orange-500 transition-colors"
            >
              info@printoz.com
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center space-x-2">
            <span>© 2024 Printöz. Tüm hakları saklıdır.</span>
            <span>•</span>
            <span className="flex items-center">
              Made with <Heart className="w-4 h-4 mx-1 text-orange-600 fill-current" /> in Turkey
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
