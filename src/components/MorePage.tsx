import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  User, 
  MapPin, 
  Bell, 
  Shield,
  Settings, 
  LogOut,
  ChevronRight,
  Gift,
  CreditCard,
  HelpCircle,
  FileText,
  Lock,
  Edit,
  Mail,
  Phone,
  Heart
} from 'lucide-react';
import { motion } from 'motion/react';
import TopNavbar from './TopNavbar';
import ResponsiveNav from './ResponsiveNav';
import { Button } from './ui/button';

interface MorePageProps {
  onLogout: () => void;
  cartCount?: number;
}

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profileImage: string;
}

export default function MorePage({ onLogout, cartCount = 0 }: MorePageProps) {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState<ProfileData>({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    profileImage: ''
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = () => {
    const saved = localStorage.getItem('userProfile');
    if (saved) {
      setProfileData(JSON.parse(saved));
    }
  };

  const getInitials = () => {
    return `${profileData.firstName.charAt(0)}${profileData.lastName.charAt(0)}`;
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      onLogout();
      navigate('/login');
    }
  };

  const accountSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'My Profile', path: '/profile', description: 'Manage your account details', color: '#00A884' },
        { icon: Heart, label: 'My Favorites', path: '/favorites', description: 'Quick access to favorite items', color: '#FF8C42' },
        { icon: MapPin, label: 'Saved Addresses', path: '/addresses', description: 'Manage delivery locations', color: '#00A884' },
        { icon: CreditCard, label: 'Payment Methods', path: '/payments', description: 'Cards & wallets', color: '#00A884' },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', path: '/notifications', description: 'Order updates & offers', color: '#FF8C42' },
        { icon: Gift, label: 'Offers & Rewards', path: '/offers', description: 'Coupons & cashback', color: '#FF8C42' },
        { icon: Settings, label: 'Settings', path: '/settings', description: 'App preferences', color: '#4F4F4F' },
      ],
    },
    {
      title: 'Help & Support',
      items: [
        { icon: HelpCircle, label: 'Help Center', path: '/help', description: 'FAQs & guides', color: '#4F4F4F' },
        { icon: FileText, label: 'Terms & Conditions', path: '/terms', description: 'Legal information', color: '#4F4F4F' },
        { icon: Lock, label: 'Privacy Policy', path: '/privacy', description: 'How we protect your data', color: '#4F4F4F' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24 lg:pb-20">
      <TopNavbar showSearch={false} fullWidth={true} />

      {/* Mobile Layout */}
      <div className="lg:hidden">
        <div className="p-4 space-y-6">
          {/* Profile Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-[#00A884] to-[#00A884]/90 rounded-3xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center overflow-hidden">
                {profileData.profileImage ? (
                  <img src={profileData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-white text-xl">{getInitials()}</span>
                )}
              </div>
              <div className="flex-1">
                <h2 className="text-xl mb-1">{profileData.firstName} {profileData.lastName}</h2>
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <Mail className="w-3.5 h-3.5" />
                  <span>{profileData.email}</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 text-sm mt-1">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{profileData.phone}</span>
                </div>
              </div>
              <Link to="/profile" className="p-2.5 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-colors">
                <Edit className="w-5 h-5" />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/20">
              <div className="text-center">
                <p className="text-2xl mb-1">24</p>
                <p className="text-xs text-white/80">Orders</p>
              </div>
              <div className="text-center">
                <p className="text-2xl mb-1">$240</p>
                <p className="text-xs text-white/80">Spent</p>
              </div>
              <div className="text-center">
                <p className="text-2xl mb-1">4.8</p>
                <p className="text-xs text-white/80">Rating</p>
              </div>
            </div>
          </motion.div>

          {/* Menu Sections */}
          {accountSections.map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h3 className="text-[#1A1A1A] mb-3 px-2 text-sm">{section.title}</h3>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={itemIndex}
                      to={item.path}
                      className="flex items-center gap-4 p-4 hover:bg-[#F9FAFB] active:bg-gray-100 transition-colors border-b border-gray-50 last:border-0 min-h-[72px]"
                    >
                      <div 
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${item.color}15` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: item.color }} />
                      </div>
                      <div className="flex-1">
                        <p className="text-[#1A1A1A] mb-0.5">{item.label}</p>
                        <p className="text-xs text-[#4F4F4F]">{item.description}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#4F4F4F] flex-shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          ))}

          {/* Logout Button - Sticky at bottom on mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="sticky bottom-20 pt-4"
          >
            <Button
              onClick={handleLogout}
              className="w-full h-14 bg-red-500 hover:bg-red-600 text-white rounded-2xl shadow-lg text-base"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </Button>
          </motion.div>

          {/* App Version */}
          <p className="text-center text-xs text-[#4F4F4F] pb-4">
            TakeFood v1.0.0
          </p>
        </div>
      </div>

      {/* Desktop Layout - Two Column */}
      <div className="hidden lg:block">
        <div className="max-w-[1400px] mx-auto p-6">
          <div className="grid grid-cols-12 gap-6">
            {/* Left Sidebar - Navigation */}
            <div className="col-span-4 space-y-6">
              {/* Profile Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gradient-to-br from-[#00A884] to-[#00A884]/90 rounded-3xl p-8 text-white shadow-lg sticky top-24"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center overflow-hidden">
                    {profileData.profileImage ? (
                      <img src={profileData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-white text-xl">{getInitials()}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl mb-2">{profileData.firstName} {profileData.lastName}</h2>
                    <Link 
                      to="/profile"
                      className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-colors text-sm flex items-center gap-2 inline-flex"
                    >
                      <Edit className="w-4 h-4" />
                      Edit Profile
                    </Link>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-white/90">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{profileData.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">{profileData.phone}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/20">
                  <div className="text-center">
                    <p className="text-3xl mb-1">24</p>
                    <p className="text-xs text-white/80">Orders</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl mb-1">$240</p>
                    <p className="text-xs text-white/80">Spent</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl mb-1">4.8</p>
                    <p className="text-xs text-white/80">Rating</p>
                  </div>
                </div>

                {/* Logout Button - Bottom of sidebar */}
                <div className="mt-8 pt-6 border-t border-white/20">
                  <Button
                    onClick={handleLogout}
                    className="w-full h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border-0 rounded-xl"
                  >
                    <LogOut className="w-5 h-5 mr-2" />
                    Logout
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Right Content Panel */}
            <div className="col-span-8 space-y-6">
              {accountSections.map((section, sectionIndex) => (
                <motion.div
                  key={sectionIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: sectionIndex * 0.1 }}
                >
                  <h3 className="text-[#1A1A1A] text-xl mb-4">{section.title}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {section.items.map((item, itemIndex) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={itemIndex}
                          to={item.path}
                          className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all group border border-gray-100"
                        >
                          <div className="flex items-start gap-4">
                            <div 
                              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                              style={{ backgroundColor: `${item.color}15` }}
                            >
                              <Icon className="w-6 h-6" style={{ color: item.color }} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <p className="text-[#1A1A1A]">{item.label}</p>
                                <ChevronRight className="w-5 h-5 text-[#4F4F4F] opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                              <p className="text-sm text-[#4F4F4F]">{item.description}</p>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              ))}

              {/* App Version */}
              <p className="text-center text-sm text-[#4F4F4F] pt-8">
                TakeFood v1.0.0 • © 2025 All rights reserved
              </p>
            </div>
          </div>
        </div>
      </div>

      <ResponsiveNav cartCount={cartCount} />
    </div>
  );
}