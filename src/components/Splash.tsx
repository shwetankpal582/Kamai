import { motion } from 'motion/react';
import { UtensilsCrossed } from 'lucide-react';

export default function Splash() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#00A884] to-[#00A884]/90 flex items-center justify-center overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mb-48" />
      
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center gap-6 relative z-10"
      >
        {/* Logo with animation */}
        <motion.div
          className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-2xl"
          animate={{ 
            rotate: [0, 5, -5, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatDelay: 0.5,
            ease: "easeInOut"
          }}
        >
          <UtensilsCrossed className="w-10 h-10 text-[#00A884]" />
        </motion.div>

        {/* App name */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-white text-4xl mb-2">TakeFood</h1>
          <p className="text-white/80 text-sm">Delicious food, delivered fast</p>
        </motion.div>

        {/* Loading bar */}
        <motion.div
          className="w-32 h-1 bg-white/30 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="h-full bg-white rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ 
              delay: 0.7,
              duration: 1.3,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}