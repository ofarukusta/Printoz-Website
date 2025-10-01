import { Sparkles, Box, Zap, ShoppingCart, Info, Package } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function Hero() {
  const { t } = useTranslation();
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-slate-50 opacity-70" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-6 shadow-sm">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-semibold">{t('header.subtitle')}</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            {t('hero.title')}
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="#products"
              className="bg-orange-600 text-white px-8 py-4 rounded-xl hover:bg-orange-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 min-w-[200px] text-center"
            >
              {t('hero.cta')}
            </a>
            <a
              href="#footer"
              className="bg-white text-gray-900 px-8 py-4 rounded-xl hover:bg-gray-50 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border-2 border-gray-200 min-w-[200px] text-center"
            >
              {t('header.nav.contact')}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex flex-col items-center p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 p-4 rounded-xl mb-4">
                <Box className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{t('features.quality.title')}</h3>
              <p className="text-gray-600 text-sm text-center">
                {t('features.quality.description')}
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 p-4 rounded-xl mb-4">
                <Sparkles className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{t('features.design.title')}</h3>
              <p className="text-gray-600 text-sm text-center">
                {t('features.design.description')}
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 p-4 rounded-xl mb-4">
                <Zap className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{t('features.delivery.title')}</h3>
              <p className="text-gray-600 text-sm text-center">
                {t('features.delivery.description')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
