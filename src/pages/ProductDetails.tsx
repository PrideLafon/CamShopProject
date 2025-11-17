import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Share2, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from '../components/Header';

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-20 px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-8">
              <img
                src="https://img-wrapper.vercel.app/image?url=https://placehold.co/600x600/22c55e/ffffff?text=Product+Image"
                alt="Product"
                className="w-full h-auto rounded-lg"
              />
              <div className="grid grid-cols-4 gap-4 mt-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <img
                    key={i}
                    src={`https://img-wrapper.vercel.app/image?url=https://placehold.co/150x150/22c55e/ffffff?text=${i + 1}`}
                    alt={`Thumbnail ${i + 1}`}
                    className="w-full h-auto rounded-lg cursor-pointer hover:opacity-75 transition-opacity"
                  />
                ))}
              </div>
            </div>

            <div className="p-8">
              <div className="flex items-center gap-2 mb-4">
                <Link to="/marketplace" className="text-green-600 hover:underline text-sm">Marketplace</Link>
                <span className="text-gray-400">/</span>
                <span className="text-gray-600 text-sm">Electronics</span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">Premium Wireless Headphones</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <span className="text-gray-600">(124 {t('reviews')})</span>
              </div>

              <p className="text-4xl font-bold text-green-600 mb-6">45,000 XAF</p>

              <div className="flex items-center gap-2 mb-6">
                <Store className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900 font-semibold">John's Electronics</span>
                <span className="text-green-600 text-sm">✓ Verified</span>
              </div>

              <div className="mb-6">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {t('inStock')}
                </span>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="font-semibold text-gray-900">{t('description')}</h3>
                <p className="text-gray-700 leading-relaxed">
                  Experience premium sound quality with these wireless headphones. Features include:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Active Noise Cancellation</li>
                  <li>30-hour battery life</li>
                  <li>Bluetooth 5.0 connectivity</li>
                  <li>Comfortable over-ear design</li>
                  <li>Built-in microphone for calls</li>
                </ul>
              </div>

              <div className="flex gap-4 mb-6">
                <button className="flex-1 bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  {t('addToCart')}
                </button>
                <button className="bg-white border-2 border-green-600 text-green-600 px-6 py-4 rounded-lg hover:bg-green-50 transition-colors">
                  <Heart className="w-6 h-6" />
                </button>
                <button className="bg-white border-2 border-gray-300 text-gray-600 px-6 py-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-semibold text-gray-900 mb-4">Contact Vendor</h3>
                <div className="flex gap-4">
                  <button className="flex-1 bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors">
                    WhatsApp
                  </button>
                  <button className="flex-1 bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                    Call
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Store = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

export default ProductDetails;
