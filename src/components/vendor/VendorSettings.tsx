import React from 'react';
import { Save } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const VendorSettings: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('settings')}</h1>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Shop Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shop Name</label>
              <input type="text" defaultValue="John's Electronics" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" defaultValue="We sell quality electronics at affordable prices." />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input type="tel" defaultValue="+237 123 456 789" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" defaultValue="john@electronics.cm" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-4">
                <img src="https://img-wrapper.vercel.app/image?url=https://placehold.co/60x40/FFB600/000000?text=MTN" alt="MTN MoMo" className="rounded" />
                <div>
                  <p className="font-semibold text-gray-900">MTN Mobile Money</p>
                  <p className="text-sm text-gray-600">Accept MTN MoMo payments</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-4">
                <img src="https://img-wrapper.vercel.app/image?url=https://placehold.co/60x40/FF6600/FFFFFF?text=Orange" alt="Orange Money" className="rounded" />
                <div>
                  <p className="font-semibold text-gray-900">Orange Money</p>
                  <p className="text-sm text-gray-600">Accept Orange Money payments</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Money Number</label>
              <input type="tel" placeholder="+237 XXX XXX XXX" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Notification Preferences</h2>
          <div className="space-y-4">
            <label className="flex items-center">
              <input type="checkbox" className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500" defaultChecked />
              <span className="ml-3 text-gray-700">Email notifications for new orders</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500" defaultChecked />
              <span className="ml-3 text-gray-700">SMS notifications for new orders</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500" />
              <span className="ml-3 text-gray-700">WhatsApp notifications for customer messages</span>
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
            <Save className="w-5 h-5" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorSettings;
