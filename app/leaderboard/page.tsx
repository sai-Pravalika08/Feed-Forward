'use client';

import { motion } from 'motion/react';
import { Trophy, Medal, Star, TrendingUp, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

const topDonors = [
  { id: 1, name: 'Taj Hotel', type: 'Restaurant', mealsDonated: 12500, points: 45000, badge: 'Platinum', trend: '+12%' },
  { id: 2, name: 'Fresh Bakery', type: 'Bakery', mealsDonated: 8200, points: 32000, badge: 'Gold', trend: '+8%' },
  { id: 3, name: 'TechCorp Cafeteria', type: 'Corporate', mealsDonated: 6400, points: 28000, badge: 'Gold', trend: '+15%' },
  { id: 4, name: 'Paradise Biryani', type: 'Restaurant', mealsDonated: 5100, points: 22000, badge: 'Silver', trend: '+5%' },
  { id: 5, name: 'Local Grocery', type: 'Supermarket', mealsDonated: 4800, points: 19500, badge: 'Silver', trend: '+2%' },
  { id: 6, name: 'Wedding Event Planners', type: 'Event', mealsDonated: 3200, points: 15000, badge: 'Bronze', trend: '+20%' },
];

export default function Leaderboard() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Impact Leaderboard</h1>
          <p className="text-gray-500 mt-1">Recognizing our top contributors in the fight against hunger.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm flex items-center justify-center w-full sm:w-auto">
            <Award className="h-4 w-4 mr-2" />
            View My Rank
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Top 3 Podium */}
        {topDonors.slice(0, 3).map((donor, idx) => (
          <motion.div
            key={donor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
              "bg-white rounded-xl shadow-sm border p-6 flex flex-col items-center text-center relative overflow-hidden",
              idx === 0 ? "border-amber-200 bg-amber-50/30 md:-translate-y-4" : 
              idx === 1 ? "border-gray-200 bg-gray-50/50" : 
              "border-orange-200 bg-orange-50/30"
            )}
          >
            {idx === 0 && <div className="absolute top-0 left-0 w-full h-1 bg-amber-400"></div>}
            {idx === 1 && <div className="absolute top-0 left-0 w-full h-1 bg-gray-400"></div>}
            {idx === 2 && <div className="absolute top-0 left-0 w-full h-1 bg-orange-400"></div>}
            
            <div className={cn(
              "h-16 w-16 rounded-full flex items-center justify-center mb-4 shadow-sm",
              idx === 0 ? "bg-amber-100 text-amber-600" : 
              idx === 1 ? "bg-gray-200 text-gray-600" : 
              "bg-orange-100 text-orange-600"
            )}>
              {idx === 0 ? <Trophy className="h-8 w-8" /> : <Medal className="h-8 w-8" />}
            </div>
            
            <h3 className="font-bold text-gray-900 text-lg">{donor.name}</h3>
            <p className="text-sm text-gray-500 mb-4">{donor.type}</p>
            
            <div className="w-full space-y-2 mt-auto">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Meals Donated</span>
                <span className="font-bold text-gray-900">{donor.mealsDonated.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Impact Points</span>
                <span className="font-bold text-emerald-600">{donor.points.toLocaleString()}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">All Top Contributors</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Donor Name</th>
                <th className="px-6 py-4">Badge</th>
                <th className="px-6 py-4">Meals Donated</th>
                <th className="px-6 py-4">Impact Points</th>
                <th className="px-6 py-4 text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {topDonors.map((donor, idx) => (
                <motion.tr 
                  key={donor.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (idx * 0.05) }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-gray-900">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-100 text-gray-600 font-bold">
                      #{donor.id}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{donor.name}</div>
                    <div className="text-xs text-gray-500">{donor.type}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium flex items-center w-fit",
                      donor.badge === 'Platinum' ? "bg-slate-100 text-slate-700 border border-slate-200" :
                      donor.badge === 'Gold' ? "bg-amber-100 text-amber-700 border border-amber-200" :
                      donor.badge === 'Silver' ? "bg-gray-100 text-gray-700 border border-gray-200" :
                      "bg-orange-100 text-orange-700 border border-orange-200"
                    )}>
                      <Star className="h-3 w-3 mr-1" />
                      {donor.badge}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{donor.mealsDonated.toLocaleString()}</td>
                  <td className="px-6 py-4 font-bold text-emerald-600">{donor.points.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end text-emerald-600 font-medium">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      {donor.trend}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
