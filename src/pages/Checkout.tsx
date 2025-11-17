import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Header from '../components/Header';

const Checkout: React.FC = () => {
  const { t } = useLanguage();
  const [paymentMethod, setPaymentMethod] = useState<'mtn' | 'orange'>('mtn');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-20 px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('checkout')}</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Delivery Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input type="tel" placeholder="+237 XXX XXX XXX" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Address</label>
                    <textarea rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" placeholder="Street, City, Region"></textarea>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-gray-900 mb-4">{t('payWith')}</h2>
                <div className="space-y-4">
                  <div
                    onClick={() => setPaymentMethod('mtn')}
                    className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      paymentMethod === 'mtn' ? 'border-green-600 bg-green-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src="https://img-wrapper.vercel.app/image?url=https://placehold.co/80x50/FFB600/000000?text=MTN" alt="MTN MoMo" className="rounded" />
                    <div className="ml-4 flex-1">
                      <p className="font-semibold text-gray-900">MTN Mobile Money</p>
                      <p className="text-sm text-gray-600">Pay with MTN MoMo</p>
                    </div>
                    {paymentMethod === 'mtn' && (
                      <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div
                    onClick={() => setPaymentMethod('orange')}
                    className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                      paymentMethod === 'orange' ? 'border-orange-600 bg-orange-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src="https://img-wrapper.vercel.app/image?url=https://placehold.co/80x50/FF6600/FFFFFF?text=Orange" alt="Orange Money" className="rounded" />
                    <div className="ml-4 flex-1">
                      <p className="font-semibold text-gray-900">Orange Money</p>
                      <p className="text-sm text-gray-600">Pay with Orange Money</p>
                    </div>
                    {paymentMethod === 'orange' && (
                      <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {paymentMethod && (
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Money Number</label>
                      <input
                        type="tel"
                        placeholder="+237 XXX XXX XXX"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>{t('subtotal')}</span>
                    <span>85,000 XAF</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>{t('shipping')}</span>
                    <span>2,000 XAF</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between text-xl font-bold text-gray-900">
                    <span>{t('total')}</span>
                    <span className="text-green-600">87,000 XAF</span>
                  </div>
                </div>
                <button className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                  {t('placeOrder')}
                </button>
                <p className="text-xs text-gray-600 text-center mt-4">
                  By placing your order, you agree to our Terms & Conditions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
