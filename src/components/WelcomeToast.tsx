import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';

interface WelcomeToastProps {
  isVisible: boolean;
  isNewUser: boolean;
  userName?: string;
}

export default function WelcomeToast({ isVisible, isNewUser, userName }: WelcomeToastProps) {
  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] max-w-md w-full mx-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 flex items-center gap-4">
            {/* Icon */}
            <div className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center ${
              isNewUser ? 'bg-gradient-to-br from-[#FF8C42] to-[#FF8C42]/80' : 'bg-gradient-to-br from-[#00A884] to-[#00A884]/80'
            }`}>
              {isNewUser ? (
                <Sparkles className="w-7 h-7 text-white" />
              ) : (
                <Check className="w-7 h-7 text-white" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-[#1A1A1A] mb-1">
                {isNewUser ? '🎉 Welcome to TakeFood!' : `Welcome back${userName ? `, ${userName}` : ''}!`}
              </h3>
              <p className="text-sm text-[#4F4F4F]">
                {isNewUser ? 'Explore amazing menus and restaurants' : 'Ready to order something delicious?'}
              </p>
            </div>

            {/* Animated progress bar */}
            <motion.div 
              className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00A884] to-[#FF8C42] rounded-b-2xl origin-left"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 1.5, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
