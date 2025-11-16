import { ArrowLeft, Construction } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import TopNavbar from './TopNavbar';
import ResponsiveNav from './ResponsiveNav';
import { motion } from 'motion/react';

interface PlaceholderPageProps {
  title: string;
  description?: string;
  cartCount?: number;
}

export default function PlaceholderPage({ title, description, cartCount = 0 }: PlaceholderPageProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24 lg:pb-20">
      <TopNavbar showSearch={false} />

      <div className="max-w-[800px] mx-auto p-4 lg:p-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#4F4F4F] hover:text-[#00A884] transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm text-center"
        >
          <div className="w-24 h-24 bg-[#00A884]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Construction className="w-12 h-12 text-[#00A884]" />
          </div>

          <h1 className="text-[#1A1A1A] mb-3">{title}</h1>
          
          {description && (
            <p className="text-[#4F4F4F] mb-8 max-w-md mx-auto">
              {description}
            </p>
          )}

          <p className="text-[#4F4F4F] mb-8">
            This page is under construction and will be available soon.
          </p>

          <Button
            onClick={() => navigate('/home')}
            className="bg-[#00A884] hover:bg-[#00A884]/90 text-white h-12 px-8 rounded-xl"
          >
            Go to Home
          </Button>
        </motion.div>
      </div>

      <ResponsiveNav cartCount={cartCount} />
    </div>
  );
}