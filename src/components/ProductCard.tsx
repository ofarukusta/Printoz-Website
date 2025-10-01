import { ShoppingCart } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  shopierLink: string;
}

interface ProductCardProps {
  product: Product;
}

        function ProductCard({ product }: ProductCardProps) {
          const { t } = useTranslation();
          return (
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col">
              <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  {product.name}
                </h3>

                <div className="flex-grow"></div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-bold text-orange-600">
                    {product.price} ₺
                  </span>
                </div>

                <a
                  href={product.shopierLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 bg-orange-600 text-white py-3 rounded-xl hover:bg-orange-700 transition-all duration-300 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>{t('products.addToCart')}</span>
                </a>
              </div>
            </div>
          );
        }

export default ProductCard;
