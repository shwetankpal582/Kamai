import { Wallet, TrendingUp, Receipt, DollarSign, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import TopNavbar from './TopNavbar';
import ResponsiveNav from './ResponsiveNav';

interface FinancesProps {
  cartCount?: number;
}

export default function Finances({ cartCount = 0 }: FinancesProps) {
  const stats = [
    { label: 'Total Spent', value: '$1,245.50', icon: DollarSign, color: '#00A884', trend: '+12%' },
    { label: 'This Month', value: '$240.00', icon: Calendar, color: '#FF8C42', trend: '+8%' },
    { label: 'Avg Order', value: '$32.50', icon: Receipt, color: '#4F4F4F', trend: '+5%' },
    { label: 'Orders', value: '38', icon: TrendingUp, color: '#00A884', trend: '+15%' },
  ];

  const transactions = [
    { id: 1, restaurant: 'Bella Italia', amount: 35.97, date: 'Nov 15, 2025', type: 'order' },
    { id: 2, restaurant: 'Burger House', amount: 16.97, date: 'Nov 14, 2025', type: 'order' },
    { id: 3, restaurant: 'Spice Garden', amount: 24.96, date: 'Nov 13, 2025', type: 'refund' },
    { id: 4, restaurant: 'Sushi Bar', amount: 45.50, date: 'Nov 12, 2025', type: 'order' },
    { id: 5, restaurant: 'Pizza Corner', amount: 28.99, date: 'Nov 11, 2025', type: 'order' },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24 lg:pb-20">
      <TopNavbar showSearch={false} fullWidth={true} />

      <div className="max-w-[1400px] mx-auto p-4 lg:p-6">
        <div className="mb-6">
          <h1 className="text-[#1A1A1A] mb-2">Finances</h1>
          <p className="text-[#4F4F4F]">Track your spending and orders</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-4 lg:p-6 shadow-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: stat.color }} />
                  </div>
                  <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                    {stat.trend}
                  </span>
                </div>
                <p className="text-2xl lg:text-3xl text-[#1A1A1A] mb-1">{stat.value}</p>
                <p className="text-sm text-[#4F4F4F]">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Spending Chart Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-sm mb-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[#1A1A1A]">Spending Overview</h2>
            <select className="px-4 py-2 bg-[#F9FAFB] rounded-xl text-sm text-[#4F4F4F] border-0">
              <option>Last 30 days</option>
              <option>Last 3 months</option>
              <option>Last 6 months</option>
              <option>This year</option>
            </select>
          </div>

          {/* Simple Bar Chart Visualization */}
          <div className="flex items-end justify-between gap-2 h-48">
            {[65, 85, 45, 90, 70, 55, 80].map((height, index) => (
              <motion.div
                key={index}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className="flex-1 bg-gradient-to-t from-[#00A884] to-[#00A884]/60 rounded-t-lg relative group"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#1A1A1A] text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  ${(height * 2).toFixed(2)}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-[#4F4F4F]">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-[#1A1A1A] mb-4">Recent Transactions</h2>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {transactions.map((transaction, index) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-[#F9FAFB] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    transaction.type === 'refund' ? 'bg-red-50' : 'bg-[#00A884]/10'
                  }`}>
                    {transaction.type === 'refund' ? (
                      <TrendingUp className="w-5 h-5 text-red-500 rotate-180" />
                    ) : (
                      <Receipt className="w-5 h-5 text-[#00A884]" />
                    )}
                  </div>
                  <div>
                    <p className="text-[#1A1A1A] mb-0.5">{transaction.restaurant}</p>
                    <p className="text-xs text-[#4F4F4F]">{transaction.date}</p>
                  </div>
                </div>
                <p className={`${
                  transaction.type === 'refund' ? 'text-green-600' : 'text-[#1A1A1A]'
                }`}>
                  {transaction.type === 'refund' ? '+' : '-'}${transaction.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <ResponsiveNav cartCount={cartCount} />
    </div>
  );
}