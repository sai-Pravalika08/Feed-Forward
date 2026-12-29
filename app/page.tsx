'use client';

import { motion } from 'motion/react';
import { StatCard } from '@/components/StatCard';
import dynamic from 'next/dynamic';
import { 
  HeartHandshake, 
  Users, 
  MapPin, 
  AlertTriangle,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const DashboardChart = dynamic(() => import('@/components/DashboardChart').then(mod => mod.DashboardChart), { ssr: false });

const recentDonations = [
  { id: 'DON-1029', donor: 'Taj Hotel', items: '50 Meals (Rice, Curry)', status: 'In Transit', time: '10 mins ago', quality: '98%' },
  { id: 'DON-1028', donor: 'Fresh Bakery', items: '100 Loaves of Bread', status: 'Pending Pickup', time: '25 mins ago', quality: '95%' },
  { id: 'DON-1027', donor: 'Corporate Event', items: '200 Buffet Plates', status: 'Delivered', time: '1 hour ago', quality: '99%' },
  { id: 'DON-1026', donor: 'Local Grocery', items: '50kg Vegetables', status: 'Delivered', time: '3 hours ago', quality: '85%' },
];

export default function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Real-time monitoring of food redistribution.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
            Download Report
          </button>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm">
            Emergency SOS Broadcast
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Meals Rescued" 
          value="124,592" 
          icon={HeartHandshake} 
          trend={{ value: 12.5, isPositive: true }}
          delay={0.1}
        />
        <StatCard 
          title="Active Delivery Agents" 
          value="843" 
          icon={Users} 
          trend={{ value: 4.2, isPositive: true }}
          delay={0.2}
        />
        <StatCard 
          title="High Need Areas" 
          value="12" 
          icon={MapPin} 
          trend={{ value: 2.1, isPositive: false }}
          delay={0.3}
        />
        <StatCard 
          title="Spoilage Alerts" 
          value="3" 
          icon={AlertTriangle} 
          trend={{ value: 15.0, isPositive: false }}
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Donations vs Requests</h2>
            <select className="text-sm border-gray-200 rounded-md text-gray-500 focus:ring-emerald-500 focus:border-emerald-500">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <DashboardChart />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <Link href="/donations" className="text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {recentDonations.map((donation, i) => (
              <div key={donation.id} className="flex flex-col p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-semibold text-gray-900 text-sm">{donation.donor}</span>
                  <span className="text-xs text-gray-500">{donation.time}</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{donation.items}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className={cn(
                    "text-xs px-2 py-1 rounded-full font-medium",
                    donation.status === 'Delivered' ? "bg-emerald-100 text-emerald-700" :
                    donation.status === 'In Transit' ? "bg-blue-100 text-blue-700" :
                    "bg-amber-100 text-amber-700"
                  )}>
                    {donation.status}
                  </span>
                  <div className="flex items-center text-xs text-gray-500">
                    <ShieldCheck className="h-3 w-3 mr-1 text-emerald-500" />
                    AI Score: {donation.quality}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
