import React, { useMemo } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Store, Users, ShoppingBag, BarChart3, Settings, LogOut } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { faker } from '@faker-js/faker';

const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();
  const location = useLocation();

  const stats = useMemo(() => [
    { label: 'Total Revenue', value: `${faker.number.int({ min: 5000000, max: 50000000 }).toLocaleString()} XAF`, color: 'green', change: '+12%' },
    { label: 'Active Vendors', value: faker.number.int({ min: 100, max: 500 }), color: 'blue', change: '+8%' },
    { label: 'Total Orders', value: faker.number.int({ min: 1000, max: 10000 }).toLocaleString(), color: 'purple', change: '+15%' },
    { label: 'Active Customers', value: faker.number.int({ min: 5000, max: 50000 }).toLocaleString(), color: 'orange', change: '+20%' },
  ], []);

  const revenueData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
      revenue: faker.number.int({ min: 1000000, max: 5000000 }),
      orders: faker.number.int({ min: 500, max: 2000 }),
    }));
  }, []);

  const categoryData = useMemo(() => {
    return ['Electronics', 'Fashion', 'Home', 'Beauty', 'Food', 'Sports'].map(category => ({
      name: category,
      value: faker.number.int({ min: 100000, max: 1000000 }),
    }));
  }, []);

  const COLORS = ['#22c55e', '#3b82f6', '#a855f7', '#f59e0b', '#ef4444', '#06b6d4'];

  const navItems = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { path: '/admin/dashboard/vendors', icon: Store, label: 'Vendors' },
    { path: '/admin/dashboard/customers', icon: Users, label: t('customers') },
    { path: '/admin/dashboard/orders', icon: ShoppingBag, label: t('orders') },
    { path: '/admin/dashboard/analytics', icon: BarChart3, label: t('analytics') },
    { path: '/admin/dashboard/settings', icon: Settings, label: t('settings') },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-white shadow-lg hidden md:block">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900">Admin Portal</h2>
          <p className="text-sm text-gray-600">CamShop Platform</p>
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
              <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin {t('dashboard')}</h1>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                    <p className="text-gray-600 mb-2">{stat.label}</p>
                    <div className="flex items-end justify-between">
                      <p className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</p>
                      <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Revenue Trend</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Orders Trend</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="orders" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Sales by Category</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Vendors</h2>
                  <div className="space-y-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <Store className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{faker.company.name()}</p>
                            <p className="text-sm text-gray-600">{faker.number.int({ min: 10, max: 100 })} products</p>
                          </div>
                        </div>
                        <span className="text-green-600 text-sm font-semibold">Active</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          } />
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboard;
