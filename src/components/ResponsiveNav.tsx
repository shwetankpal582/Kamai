import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Wallet, MoreHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

interface ResponsiveNavProps {
  cartCount?: number;
}

const navItems = [
  { path: '/home', label: 'Home', icon: Home },
  { path: '/orders', label: 'Orders', icon: ShoppingBag },
  { path: '/finances', label: 'Finances', icon: Wallet },
  { path: '/more', label: 'More', icon: MoreHorizontal },
];

export default function ResponsiveNav({ cartCount = 0 }: ResponsiveNavProps) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Bottom Navigation - All screen sizes */}
      <div className="fixed bottom-0 left-0 right-0 bg-white z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto flex items-center justify-around lg:justify-center lg:gap-8 px-2 lg:px-6 py-2 lg:py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex-1 lg:flex-initial relative"
              >
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col lg:flex-row items-center justify-center py-3 px-2 lg:px-6 rounded-2xl transition-all relative lg:gap-3 ${
                    active ? 'text-[#00A884] lg:bg-[#00A884] lg:text-white' : 'text-[#4F4F4F] lg:hover:bg-[#F9FAFB]'
                  }`}
                >
                  {/* Active Top Indicator - Mobile only */}
                  {active && (
                    <motion.div
                      layoutId="activeTab"
                      className="lg:hidden absolute -top-[2px] left-1/2 -translate-x-1/2 w-12 h-1 bg-[#00A884] rounded-full"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}

                  <div className="relative">
                    <Icon className={`w-6 h-6 lg:w-5 lg:h-5 mb-1 lg:mb-0 ${active ? 'stroke-[2.5px]' : ''}`} />
                  </div>

                  <span className={`text-xs lg:text-sm ${active ? '' : ''}`}>
                    {item.label}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}