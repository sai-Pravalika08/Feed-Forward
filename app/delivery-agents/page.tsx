'use client';

import { motion } from 'motion/react';
import { Users, Star, Navigation, MapPin, CheckCircle, Phone, ShieldCheck, Car } from 'lucide-react';
import { cn } from '@/lib/utils';

const agents = [
  { id: 'AGT-402', name: 'Rajesh Kumar', status: 'Active', rating: 4.9, deliveries: 142, location: 'Secunderabad', currentTask: 'DON-1029', coords: '17.4399° N, 78.4983° E', phone: '+91 98765 43210', vehicle: 'TS09 EA 1234', verified: true },
  { id: 'AGT-405', name: 'Suresh Reddy', status: 'Available', rating: 4.8, deliveries: 89, location: 'Kukatpally', currentTask: null, coords: '17.4849° N, 78.4057° E', phone: '+91 91234 56789', vehicle: 'TS07 BC 5678', verified: true },
  { id: 'AGT-412', name: 'Amit Patel', status: 'Active', rating: 5.0, deliveries: 312, location: 'Charminar', currentTask: 'DON-1024', coords: '17.3616° N, 78.4747° E', phone: '+91 99887 76655', vehicle: 'TS11 XY 9012', verified: true },
  { id: 'AGT-418', name: 'Rahul Sharma', status: 'Offline', rating: 4.6, deliveries: 45, location: 'Hitec City', currentTask: null, coords: '17.4435° N, 78.3772° E', phone: '+91 98765 11223', vehicle: 'TS08 MN 3456', verified: true },
  { id: 'AGT-422', name: 'Vikram Singh', status: 'Available', rating: 4.9, deliveries: 201, location: 'Nampally', currentTask: null, coords: '17.3850° N, 78.4680° E', phone: '+91 90000 00000', vehicle: 'TS10 PQ 7890', verified: true },
];

export default function DeliveryAgents() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Delivery Agents</h1>
          <p className="text-gray-500 mt-1">Manage delivery partners, view current GPS locations, and trust scores.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm flex items-center justify-center w-full sm:w-auto">
            <Users className="h-4 w-4 mr-2" />
            Auto-Assign Pending
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent, idx) => (
          <motion.div 
            key={agent.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-lg">
                  {agent.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-gray-900">{agent.name}</h3>
                    {agent.verified && <span title="Aadhar Verified"><ShieldCheck className="h-4 w-4 text-blue-500" /></span>}
                  </div>
                  <div className="flex items-center text-xs text-gray-500 mt-0.5">
                    <Star className="h-3 w-3 mr-1 text-amber-500 fill-amber-500" />
                    <span className="font-medium text-gray-700 mr-1">{agent.rating}</span>
                    Trust Score
                  </div>
                </div>
              </div>
              <span className={cn(
                "px-2.5 py-1 rounded-full text-xs font-medium border",
                agent.status === 'Active' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                agent.status === 'Available' ? "bg-blue-50 text-blue-700 border-blue-200" :
                "bg-gray-50 text-gray-600 border-gray-200"
              )}>
                {agent.status}
              </span>
            </div>

            <div className="space-y-3 flex-1">
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="h-4 w-4 mr-2 text-gray-400" />
                Contact: <span className="font-medium text-gray-900 ml-1">{agent.phone}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Car className="h-4 w-4 mr-2 text-gray-400" />
                Vehicle: <span className="font-medium text-gray-900 ml-1">{agent.vehicle}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                Location: <span className="font-medium text-gray-900 ml-1">{agent.location}</span>
              </div>
              <div className="flex items-center text-xs text-gray-500 pl-6">
                GPS: {agent.coords}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 mr-2 text-gray-400" />
                Total Deliveries: <span className="font-medium text-gray-900 ml-1">{agent.deliveries}</span>
              </div>
              {agent.currentTask && (
                <div className="flex items-center text-sm text-gray-600 bg-gray-50 p-2 rounded-lg border border-gray-100">
                  <Navigation className="h-4 w-4 mr-2 text-emerald-500" />
                  En route: <span className="font-medium text-emerald-700 ml-1">{agent.currentTask}</span>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex gap-2">
              <button className="flex-1 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors">
                View Profile
              </button>
              <button 
                disabled={agent.status !== 'Available'}
                className="flex-1 bg-emerald-50 text-emerald-700 px-3 py-2 rounded-lg text-xs font-medium hover:bg-emerald-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Assign Task
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
