import { useState } from 'react';
import { UtensilsCrossed, Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { motion, AnimatePresence } from 'motion/react';

interface AuthProps {
  onAuth: (isNewUser: boolean, userName?: string) => void;
}

export default function Auth({ onAuth }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Pass isNewUser flag and name to parent
    onAuth(!isLogin, isLogin ? undefined : name);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#00A884]/5 via-white to-[#FF8C42]/5 flex items-center justify-center p-6">
      {/* Decorative background circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00A884]/5 rounded-full -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF8C42]/5 rounded-full -ml-48 -mb-48" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className="w-14 h-14 bg-[#00A884] rounded-2xl flex items-center justify-center shadow-lg">
            <UtensilsCrossed className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-[#1A1A1A] text-3xl">TakeFood</h1>
            <p className="text-[#4F4F4F] text-sm">Delicious food, delivered fast</p>
          </div>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-xl border border-gray-100">
          {/* Tab Switcher */}
          <div className="flex bg-[#F9FAFB] rounded-2xl p-1 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 px-4 rounded-xl transition-all ${
                isLogin
                  ? 'bg-white text-[#00A884] shadow-sm'
                  : 'text-[#4F4F4F] hover:text-[#1A1A1A]'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 px-4 rounded-xl transition-all ${
                !isLogin
                  ? 'bg-white text-[#00A884] shadow-sm'
                  : 'text-[#4F4F4F] hover:text-[#1A1A1A]'
              }`}
            >
              Sign Up
            </button>
          </div>

          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-6">
                  <h2 className="text-[#1A1A1A] mb-2">Welcome back!</h2>
                  <p className="text-[#4F4F4F]">Sign in to continue ordering</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-[#1A1A1A]">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4F4F4F]" />
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-12 h-12 bg-[#F9FAFB] border-gray-200 focus:border-[#00A884] transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-[#1A1A1A]">Password</label>
                      <button type="button" className="text-sm text-[#00A884] hover:underline">
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4F4F4F]" />
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-12 pr-12 h-12 bg-[#F9FAFB] border-gray-200 focus:border-[#00A884] transition-colors"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4F4F4F] hover:text-[#1A1A1A]"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-12 bg-[#00A884] hover:bg-[#00A884]/90 text-white shadow-lg shadow-[#00A884]/20 transition-all hover:shadow-xl"
                  >
                    Sign In
                  </Button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-6">
                  <h2 className="text-[#1A1A1A] mb-2">Create Account</h2>
                  <p className="text-[#4F4F4F]">Join us to start ordering</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-[#1A1A1A]">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4F4F4F]" />
                      <Input
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="pl-12 h-12 bg-[#F9FAFB] border-gray-200 focus:border-[#00A884] transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-[#1A1A1A]">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4F4F4F]" />
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-12 h-12 bg-[#F9FAFB] border-gray-200 focus:border-[#00A884] transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-[#1A1A1A]">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4F4F4F]" />
                      <Input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="pl-12 h-12 bg-[#F9FAFB] border-gray-200 focus:border-[#00A884] transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-[#1A1A1A]">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4F4F4F]" />
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-12 pr-12 h-12 bg-[#F9FAFB] border-gray-200 focus:border-[#00A884] transition-colors"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4F4F4F] hover:text-[#1A1A1A]"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-12 bg-[#00A884] hover:bg-[#00A884]/90 text-white shadow-lg shadow-[#00A884]/20 transition-all hover:shadow-xl"
                  >
                    Create Account
                  </Button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-xs text-center text-[#4F4F4F]">
              By continuing, you agree to our{' '}
              <button className="text-[#00A884] hover:underline">Terms of Service</button>
              {' '}and{' '}
              <button className="text-[#00A884] hover:underline">Privacy Policy</button>
            </p>
          </div>
        </div>

        {/* Bottom Note */}
        <p className="text-center text-sm text-[#4F4F4F] mt-6">
          Restaurant Owner?{' '}
          <a href="#" className="text-[#00A884] hover:underline">
            Switch to Owner Portal
          </a>
        </p>
      </motion.div>
    </div>
  );
}