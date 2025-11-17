import React, { useState, useMemo } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, BarChart3, Settings, MessageCircle, Plus, LogOut } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import VendorProducts from '../components/vendor/VendorProducts';
import VendorOrders from '../components/vendor/VendorOrders';
import VendorAnalytics from '../components/vendor/VendorAnalytics';
import VendorMessages from '../components/vendor/VendorMessages';
import VendorSettings from '../components/vendor/VendorSettings';
import { faker } from '@faker-js/faker';

const VendorDashboard: React.FC = () => {
  const { t } = useLanguage();
  const location = useLocation();

  const stats = useMemo(() => [
    { label: t('revenue'), value: `${faker.number.int({ min: 100000, max: 5000000 }).toLocaleString()} XAF`, color: 'green' },
    { label: t('orders'), value: faker.number.int({ min: 50, max: 500 }), color: 'blue' },
    { label: t('products'), value: faker.number.int({ min: 20, max: 200 }), color: 'purple' },
    { label: t('customers'), value: faker.number.int({ min: 100, max: 1000 }), color: 'orange' },
  ], [t]);

  const navItems = [
    { path: '/vendor/dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { path: '/vendor/dashboard/products', icon: Package, label: t('products') },
    { path: '/vendor/dashboard/orders', icon: ShoppingBag, label: t('orders') },
    { path: '/vendor/dashboard/analytics', icon: BarChart3, label: t('analytics') },
    { path: '/vendor/dashboard/messages', icon: MessageCircle, label: t('messages') },
    { path: '/vendor/dashboard/settings', icon: Settings, label: t('settings') },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-white shadow-lg hidden md:block">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900">Vendor Portal</h2>
          <p className="text-sm text-gray-600">John's Electronics</p>
        </div>
        <nav className="px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button className="flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 w-full">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <Routes>
          <Route path="/" element={
            <div>
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">{t('dashboard')}</h1>
                <Link to="/vendor/dashboard/products">
                  <button className="bg-green-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 hover:bg-green-700 transition-colors">
                    <Plus className="w-5 h-5" />
                    <span>{t('addProduct')}</span>
                  </button>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                    <p className="text-gray-600 mb-2">{stat.label}</p>
                    <p className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-900">{t('recentOrders')}</h2>
                    <Link to="/vendor/dashboard/orders" className="text-green-600 hover:underline">
                      {t('viewAll')}
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="flex justify-between items-center pb-4 border-b last:border-b-0">
                        <div>
                          <p className="font-semibold">Order #{faker.string.alphanumeric(8).toUpperCase()}</p>
                          <p className="text-sm text-gray-600">{faker.person.fullName()}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{faker.number.int({ min: 10000, max: 100000 })} XAF</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            i % 3 === 0 ? 'bg-yellow-100 text-yellow-800' :
                            i % 3 === 1 ? 'bg-blue-100 text-blue-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {i % 3 === 0 ? t('pending') : i % 3 === 1 ? t('processing') : t('completed')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">{t('topProducts')}</h2>
                  <div className="space-y-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="flex items-center space-x-4">
                        <img
                          src={`https://img-wrapper.vercel.app/image?url=https://placehold.co/60x60/22c55e/ffffff?text=P${i + 1}`}
                          alt="Product"
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <p className="font-semibold">{faker.commerce.productName()}</p>
                          <p className="text-sm text-gray-600">{faker.number.int({ min: 10, max: 100 })} sold</p>
                        </div>
                        <p className="font-bold text-green-600">{faker.number.int({ min: 5000, max: 50000 })} XAF</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          } />
          <Route path="/products" element={<VendorProducts />} />
          <Route path="/orders" element={<VendorOrders />} />
          <Route path="/analytics" element={<VendorAnalytics />} />
          <Route path="/messages" element={<VendorMessages />} />
          <Route path="/settings" element={<VendorSettings />} />
        </Routes>
      </main>
    </div>
  );
};

export default VendorDashboard;
