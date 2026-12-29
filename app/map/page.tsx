'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, AlertTriangle, Navigation, MapPin, Search, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function HungerMap() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 h-full flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Hunger Map</h1>
          <p className="text-gray-500 mt-1">Real-time AI demand prediction and high-need areas within 20km.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search temples, railway stations, NGOs..." 
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-emerald-500 focus:border-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm flex items-center justify-center">
            <Navigation className="h-4 w-4 mr-2" />
            Optimize Routes
          </button>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative min-h-[600px]">
        {/* Mock Map Background */}
        <div className="absolute inset-0 bg-emerald-50/30 overflow-hidden flex items-center justify-center">
          <div className="w-[200%] h-[200%] opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #10b981 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
          
          {/* Heatmap Blobs */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/3 w-64 h-64 bg-rose-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-amber-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-1/2 left-2/3 w-56 h-56 bg-rose-400 rounded-full blur-3xl"
          />

          {/* Map Pins - Telangana Locations */}
          <div className="absolute top-[28%] left-[35%] flex flex-col items-center">
            <div className="bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg mb-2 flex items-center animate-bounce">
              <AlertTriangle className="h-3 w-3 mr-1" />
              Secunderabad Railway Station
            </div>
            <MapPin className="h-8 w-8 text-rose-600 drop-shadow-md" fill="currentColor" />
          </div>

          <div className="absolute bottom-[35%] right-[28%] flex flex-col items-center">
            <div className="bg-amber-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg mb-2 flex items-center">
              <Users className="h-3 w-3 mr-1" />
              Charminar Slums
            </div>
            <MapPin className="h-8 w-8 text-amber-500 drop-shadow-md" fill="currentColor" />
          </div>

          <div className="absolute top-[52%] left-[68%] flex flex-col items-center">
            <div className="bg-rose-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg mb-2 flex items-center">
              <AlertTriangle className="h-3 w-3 mr-1" />
              Nampally Dargah
            </div>
            <MapPin className="h-8 w-8 text-rose-500 drop-shadow-md" fill="currentColor" />
          </div>

          {/* NGOs */}
          <div className="absolute top-[15%] right-[40%] flex flex-col items-center">
            <div className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg mb-2 flex items-center">
              <Building2 className="h-3 w-3 mr-1" />
              Akshaya Patra Foundation
            </div>
            <MapPin className="h-8 w-8 text-blue-600 drop-shadow-md" fill="currentColor" />
          </div>

          <div className="absolute bottom-[20%] left-[20%] flex flex-col items-center">
            <div className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg mb-2 flex items-center">
              <Building2 className="h-3 w-3 mr-1" />
              Robin Hood Army Hub
            </div>
            <MapPin className="h-8 w-8 text-blue-600 drop-shadow-md" fill="currentColor" />
          </div>

          {/* Active Delivery Agent */}
          <div className="absolute top-[40%] left-[50%] flex flex-col items-center">
            <div className="bg-emerald-600 text-white px-2 py-1 rounded-lg text-[10px] font-bold shadow-lg mb-1 flex items-center">
              Rajesh Kumar (Agent)
            </div>
            <div className="h-4 w-4 bg-emerald-500 rounded-full border-2 border-white shadow-md"></div>
            {/* Route Line */}
            <svg className="absolute top-2 left-2 w-48 h-32 -z-10 overflow-visible" style={{ transform: 'rotate(-15deg)' }}>
              <path d="M0,0 Q50,50 100,20 T200,80" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="6 6" className="animate-[dash_20s_linear_infinite]" />
            </svg>
          </div>
        </div>

        {/* Legend Overlay */}
        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-gray-100">
          <h3 className="text-sm font-bold text-gray-900 mb-3">Map Legend</h3>
          <div className="space-y-2">
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-3 h-3 rounded-full bg-rose-500 mr-2"></div>
              Critical Need (Predicted &lt; 2hrs)
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-3 h-3 rounded-full bg-amber-500 mr-2"></div>
              Moderate Need (Predicted &lt; 6hrs)
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-3 h-3 rounded-full bg-blue-600 mr-2"></div>
              NGOs / Distribution Centers
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div>
              Active Delivery Agent
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
