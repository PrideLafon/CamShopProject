import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from '../components/Header';
import { faker } from '@faker-js/faker';

const Cart: React.FC = () => {
  const { t } = useLanguage();

  const cartItems = useMemo(() => {
    return Array.from({ length: 3 }, (_, i) => ({
      id: `item-${i + 1}`,
      name: faker.commerce.productName(),
      price: parseFloat(faker.commerce.price({ min: 5000, max: 100000 })),
      quantity: faker.number.int({ min: 1, max: 3 }),
      image: `https://img-wrapper.vercel.app/image?url=https://placehold.co/100x100/22c55e/ffffff?text=P${i + 1}`,
      vendor: faker.company.name(),
    }));
  }, []);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 2000;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-20 px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('cart')}</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center gap-6">
                    <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{item.vendor}</p>
                      <p className="text-xl font-bold text-green-600">{item.price.toFixed(0)} XAF</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button className="bg-gray-200 p-2 rounded-lg hover:bg-gray-300 transition-colors">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-semibold text-gray-900 w-8 text-center">{item.quantity}</span>
                      <button className="bg-gray-200 p-2 rounded-lg hover:bg-gray-300 transition-colors">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>{t('subtotal')}</span>
                    <span>{subtotal.toFixed(0)} XAF</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>{t('shipping')}</span>
                    <span>{shipping.toFixed(0)} XAF</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between text-xl font-bold text-gray-900">
                    <span>{t('total')}</span>
                    <span className="text-green-600">{total.toFixed(0)} XAF</span>
                  </div>
                </div>
                <Link to="/checkout">
                  <button className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                    {t('checkout')}
                  </button>
                </Link>
                <Link to="/marketplace">
                  <button className="w-full mt-3 bg-white border-2 border-green-600 text-green-600 py-4 rounded-lg font-semibold hover:bg-green-50 transition-colors">
                    Continue Shopping
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
