import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, BellOff, ShoppingCart, MapPin, Gift, Megaphone, Star, Info } from 'lucide-react';
import { motion } from 'motion/react';

interface NotificationPreferences {
  orderUpdates: boolean;
  promotions: boolean;
  newRestaurants: boolean;
  deliveryUpdates: boolean;
  paymentUpdates: boolean;
  reviewReminders: boolean;
  weeklyDigest: boolean;
  pushNotifications: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
}

export default function NotificationSettings() {
  const navigate = useNavigate();
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    orderUpdates: true,
    promotions: true,
    newRestaurants: false,
    deliveryUpdates: true,
    paymentUpdates: true,
    reviewReminders: true,
    weeklyDigest: false,
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false
  });

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = () => {
    const saved = localStorage.getItem('notificationPreferences');
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  };

  const togglePreference = (key: keyof NotificationPreferences) => {
    const updated = { ...preferences, [key]: !preferences[key] };
    setPreferences(updated);
    localStorage.setItem('notificationPreferences', JSON.stringify(updated));
  };

  const notificationCategories = [
    {
      title: 'Order & Delivery',
      items: [
        {
          key: 'orderUpdates' as keyof NotificationPreferences,
          icon: ShoppingCart,
          label: 'Order Updates',
          description: 'Get notified about order confirmation, preparation, and completion',
          color: '#00A884'
        },
        {
          key: 'deliveryUpdates' as keyof NotificationPreferences,
          icon: MapPin,
          label: 'Delivery Tracking',
          description: 'Real-time updates when your delivery partner is on the way',
          color: '#FF8C42'
        },
        {
          key: 'paymentUpdates' as keyof NotificationPreferences,
          icon: Info,
          label: 'Payment Notifications',
          description: 'Alerts for successful payments, refunds, and transaction updates',
          color: '#6366F1'
        }
      ]
    },
    {
      title: 'Promotions & Offers',
      items: [
        {
          key: 'promotions' as keyof NotificationPreferences,
          icon: Gift,
          label: 'Exclusive Offers',
          description: 'Special discounts, cashback offers, and promo codes',
          color: '#10B981'
        },
        {
          key: 'newRestaurants' as keyof NotificationPreferences,
          icon: Megaphone,
          label: 'New Restaurants',
          description: 'Be the first to know when new restaurants join',
          color: '#F59E0B'
        },
        {
          key: 'weeklyDigest' as keyof NotificationPreferences,
          icon: Star,
          label: 'Weekly Digest',
          description: 'Summary of trending dishes and restaurants near you',
          color: '#EC4899'
        }
      ]
    },
    {
      title: 'Engagement',
      items: [
        {
          key: 'reviewReminders' as keyof NotificationPreferences,
          icon: Star,
          label: 'Review Reminders',
          description: 'Gentle reminders to rate your orders and share feedback',
          color: '#8B5CF6'
        }
      ]
    }
  ];

  const channelPreferences = [
    {
      key: 'pushNotifications' as keyof NotificationPreferences,
      label: 'Push Notifications',
      description: 'Get instant alerts on your device'
    },
    {
      key: 'emailNotifications' as keyof NotificationPreferences,
      label: 'Email Notifications',
      description: 'Receive updates via email'
    },
    {
      key: 'smsNotifications' as keyof NotificationPreferences,
      label: 'SMS Notifications',
      description: 'Get text messages for important updates'
    }
  ];

  const enabledCount = Object.values(preferences).filter(Boolean).length;
  const totalCount = Object.keys(preferences).length;

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-20">
      {/* Header */}
      <div className="bg-white sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1>Notifications</h1>
            <p className="text-sm text-gray-500">{enabledCount} of {totalCount} enabled</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#00A884]/10 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-[#00A884]" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto p-4 space-y-6">
        {/* Notification Channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
        >
          <h2 className="mb-4 pb-3 border-b border-gray-100">Notification Channels</h2>
          <div className="space-y-4">
            {channelPreferences.map((channel, index) => (
              <div key={channel.key} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-[#1A1A1A] mb-1">{channel.label}</p>
                  <p className="text-sm text-gray-500">{channel.description}</p>
                </div>
                <button
                  onClick={() => togglePreference(channel.key)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    preferences[channel.key] ? 'bg-[#00A884]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      preferences[channel.key] ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Notification Categories */}
        {notificationCategories.map((category, categoryIndex) => (
          <motion.div
            key={categoryIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.1 }}
            className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
          >
            <h2 className="mb-4 pb-3 border-b border-gray-100">{category.title}</h2>
            <div className="space-y-4">
              {category.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.key} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${item.color}15` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[#1A1A1A] mb-1">{item.label}</p>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                    <button
                      onClick={() => togglePreference(item.key)}
                      className={`relative w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
                        preferences[item.key] ? 'bg-[#00A884]' : 'bg-gray-300'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          preferences[item.key] ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}

        {/* Quiet Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-6 border border-purple-100 shadow-sm"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <BellOff className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-purple-900 mb-2">Quiet Hours (Coming Soon)</h3>
              <p className="text-sm text-purple-700 mb-4">
                Set specific hours when you don't want to receive non-urgent notifications
              </p>
              <div className="flex items-center gap-3">
                <input
                  type="time"
                  className="px-3 py-2 border border-purple-200 rounded-lg bg-white text-sm"
                  disabled
                />
                <span className="text-purple-700">to</span>
                <input
                  type="time"
                  className="px-3 py-2 border border-purple-200 rounded-lg bg-white text-sm"
                  disabled
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-50 rounded-2xl p-4 border border-blue-100"
        >
          <div className="flex gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-blue-900 mb-1">About Notifications</p>
              <p className="text-xs text-blue-700">
                You can customize which notifications you receive. Critical updates like order confirmations and delivery status will always be sent regardless of these settings.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
