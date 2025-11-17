import React, { useState, useMemo } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { faker } from '@faker-js/faker';

const VendorMessages: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'whatsapp' | 'sms'>('whatsapp');

  const customers = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => ({
      id: `customer-${i + 1}`,
      name: faker.person.fullName(),
      phone: `+237 ${faker.string.numeric(9)}`,
      lastMessage: faker.lorem.sentence(),
      time: faker.date.recent({ days: 1 }).toLocaleTimeString(),
      unread: faker.number.int({ min: 0, max: 5 }),
    }));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('messages')}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 bg-green-600">
            <h2 className="text-white font-semibold">{t('customers')}</h2>
          </div>
          <div className="divide-y">
            {customers.map((customer) => (
              <div
                key={customer.id}
                onClick={() => setSelectedCustomer(customer.id)}
                className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedCustomer === customer.id ? 'bg-green-50' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-gray-900">{customer.name}</p>
                  {customer.unread > 0 && (
                    <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {customer.unread}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 truncate">{customer.lastMessage}</p>
                <p className="text-xs text-gray-500 mt-1">{customer.time}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
          {selectedCustomer ? (
            <>
              <div className="p-4 bg-green-600 flex items-center justify-between">
                <div className="text-white">
                  <p className="font-semibold">{customers.find(c => c.id === selectedCustomer)?.name}</p>
                  <p className="text-sm text-green-100">{customers.find(c => c.id === selectedCustomer)?.phone}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setMessageType('whatsapp')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      messageType === 'whatsapp' ? 'bg-white text-green-600' : 'bg-green-500 text-white'
                    }`}
                  >
                    {t('whatsapp')}
                  </button>
                  <button
                    onClick={() => setMessageType('sms')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      messageType === 'sms' ? 'bg-white text-green-600' : 'bg-green-500 text-white'
                    }`}
                  >
                    {t('sms')}
                  </button>
                </div>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto bg-gray-50" style={{ height: '400px' }}>
                <div className="space-y-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className={`flex ${i % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs p-3 rounded-lg ${
                        i % 2 === 0 ? 'bg-green-600 text-white' : 'bg-white text-gray-900'
                      }`}>
                        <p className="text-sm">{faker.lorem.sentence()}</p>
                        <p className={`text-xs mt-1 ${i % 2 === 0 ? 'text-green-100' : 'text-gray-500'}`}>
                          {faker.date.recent({ days: 1 }).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={`${t('sendMessage')} via ${messageType === 'whatsapp' ? 'WhatsApp' : 'SMS'}...`}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p>Select a customer to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorMessages;
