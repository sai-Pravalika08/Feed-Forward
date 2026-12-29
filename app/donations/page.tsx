'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ShieldCheck, Clock, MapPin, Check, X, Star, MessageSquare, Car, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

type Donation = {
  id: string;
  donor: string;
  rating: number;
  items: string;
  status: string;
  time: string;
  quality: number;
  expiryHours: number;
  location: string;
  feedback: string | null;
  agent?: {
    name: string;
    phone: string;
    vehicle: string;
    coords: string;
  };
  proofUrl?: string;
};

const initialDonations: Donation[] = [
  { id: 'DON-1029', donor: 'Taj Hotel', rating: 4.9, items: '50 Meals (Rice, Curry)', status: 'Pending Review', time: '10 mins ago', quality: 98, expiryHours: 2, location: 'Secunderabad', feedback: null },
  { id: 'DON-1028', donor: 'Fresh Bakery', rating: 4.5, items: '100 Loaves of Bread', status: 'Pending Pickup', time: '25 mins ago', quality: 95, expiryHours: 24, location: 'Kukatpally', feedback: null },
  { id: 'DON-1027', donor: 'Corporate Event', rating: 4.8, items: '200 Buffet Plates', status: 'Delivered', time: '1 hour ago', quality: 99, expiryHours: 4, location: 'Hitec City', feedback: 'Very fresh and tasty. Thank you!', agent: { name: 'Rajesh Kumar', phone: '+91 98765 43210', vehicle: 'TS09 EA 1234', coords: '17.4399° N, 78.4983° E' }, proofUrl: 'https://picsum.photos/seed/proof1/400/300' },
  { id: 'DON-1026', donor: 'Local Grocery', rating: 4.2, items: '50kg Vegetables', status: 'Delivered', time: '3 hours ago', quality: 85, expiryHours: 72, location: 'Charminar', feedback: 'Good quality veggies.', agent: { name: 'Amit Patel', phone: '+91 99887 76655', vehicle: 'TS11 XY 9012', coords: '17.3616° N, 78.4747° E' } },
  { id: 'DON-1025', donor: 'Pizza Hut', rating: 4.7, items: '20 Large Pizzas', status: 'Pending Review', time: '4 hours ago', quality: 92, expiryHours: 1, location: 'Nampally', feedback: null },
  { id: 'DON-1024', donor: 'Wedding Reception', rating: 4.6, items: '150 Mixed Meals', status: 'In Transit', time: '5 hours ago', quality: 96, expiryHours: 3, location: 'Secunderabad', feedback: null, agent: { name: 'Vikram Singh', phone: '+91 90000 00000', vehicle: 'TS10 PQ 7890', coords: '17.3850° N, 78.4680° E' } },
];

export default function Donations() {
  const [searchTerm, setSearchTerm] = useState('');
  const [donations, setDonations] = useState<Donation[]>(initialDonations);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);

  const handleApprove = (id: string) => {
    setDonations(prev => prev.map(d => d.id === id ? { ...d, status: 'Pending Pickup' } : d));
  };

  const handleReject = (id: string) => {
    setDonations(prev => prev.map(d => d.id === id ? { ...d, status: 'Rejected' } : d));
  };

  const toggleSort = () => {
    if (sortOrder === null) setSortOrder('desc');
    else if (sortOrder === 'desc') setSortOrder('asc');
    else setSortOrder(null);
  };

  const filteredAndSortedDonations = useMemo(() => {
    let result = [...donations];
    
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(d => 
        d.donor.toLowerCase().includes(lowerSearch) || 
        d.items.toLowerCase().includes(lowerSearch) ||
        d.id.toLowerCase().includes(lowerSearch)
      );
    }

    if (sortOrder) {
      result.sort((a, b) => sortOrder === 'asc' ? a.quality - b.quality : b.quality - a.quality);
    }

    return result;
  }, [donations, searchTerm, sortOrder]);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Donations</h1>
          <p className="text-gray-500 mt-1">Manage, approve, and track all food donations.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search donations..." 
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-emerald-500 focus:border-emerald-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Donor & Items</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 cursor-pointer hover:text-gray-900 transition-colors" onClick={toggleSort}>
                  <div className="flex items-center">
                    AI Quality
                    {sortOrder === 'asc' && <span className="ml-1">↑</span>}
                    {sortOrder === 'desc' && <span className="ml-1">↓</span>}
                  </div>
                </th>
                <th className="px-6 py-4">Predicted Expiry</th>
                <th className="px-6 py-4">Receiver Feedback</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredAndSortedDonations.map((donation, idx) => {
                const isExpiringSoon = donation.expiryHours <= 24 && donation.status !== 'Delivered' && donation.status !== 'Rejected';
                
                return (
                  <motion.tr 
                    key={donation.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={cn(
                      "transition-colors group",
                      isExpiringSoon ? "bg-amber-50/50 hover:bg-amber-50" : "hover:bg-gray-50"
                    )}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">{donation.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-gray-900">{donation.donor}</p>
                        <div className="flex items-center text-xs text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded">
                          <Star className="h-3 w-3 mr-0.5 fill-amber-500" />
                          {donation.rating}
                        </div>
                      </div>
                      <p className="text-gray-500 mt-0.5">{donation.items}</p>
                      <div className="flex items-center text-xs text-gray-400 mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {donation.location}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-xs font-medium",
                        donation.status === 'Delivered' ? "bg-emerald-100 text-emerald-700" :
                        donation.status === 'In Transit' ? "bg-blue-100 text-blue-700" :
                        donation.status === 'Rejected' ? "bg-rose-100 text-rose-700" :
                        "bg-amber-100 text-amber-700"
                      )}>
                        {donation.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <ShieldCheck className={cn(
                          "h-4 w-4 mr-1.5",
                          donation.quality > 90 ? "text-emerald-500" : "text-amber-500"
                        )} />
                        <span className="font-medium text-gray-900">{donation.quality}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={cn(
                        "flex items-center font-medium",
                        isExpiringSoon ? "text-rose-600" : "text-gray-600"
                      )}>
                        <Clock className={cn("h-4 w-4 mr-1.5", isExpiringSoon ? "text-rose-500" : "text-gray-400")} />
                        {donation.expiryHours} hours
                        {isExpiringSoon && <span className="ml-2 text-xs bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">Expiring Soon</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {donation.feedback ? (
                        <div className="flex items-start gap-1.5 text-sm text-gray-600 max-w-[200px]">
                          <MessageSquare className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className="line-clamp-2 italic">&quot;{donation.feedback}&quot;</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-xs">No feedback yet</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {donation.status === 'Pending Review' ? (
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => handleApprove(donation.id)}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors"
                            title="Approve"
                          >
                            <Check className="h-5 w-5" />
                          </button>
                          <button 
                            onClick={() => handleReject(donation.id)}
                            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                            title="Reject"
                          >
                            <X className="h-5 w-5" />
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setSelectedDonation(donation)}
                          className="text-emerald-600 hover:text-emerald-700 font-medium text-sm transition-colors"
                        >
                          View Details
                        </button>
                      )}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>Showing 1 to {filteredAndSortedDonations.length} of {donations.length} entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50">Previous</button>
            <button className="px-3 py-1 bg-emerald-50 text-emerald-600 font-medium rounded-md">1</button>
            <button className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedDonation && (
          <motion.div 
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Donation Details</h2>
                  <p className="text-sm text-gray-500">{selectedDonation.id}</p>
                </div>
                <button 
                  onClick={() => setSelectedDonation(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                      <ShieldCheck className="h-4 w-4 mr-2 text-emerald-500" />
                      Donor Information
                    </h3>
                    <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                      <p className="text-sm"><span className="text-gray-500">Name:</span> <span className="font-medium text-gray-900">{selectedDonation.donor}</span></p>
                      <p className="text-sm flex items-center"><span className="text-gray-500 mr-1">Rating:</span> <Star className="h-3 w-3 mr-1 text-amber-500 fill-amber-500" /> <span className="font-medium text-gray-900">{selectedDonation.rating}/5.0</span></p>
                      <p className="text-sm"><span className="text-gray-500">Items:</span> <span className="font-medium text-gray-900">{selectedDonation.items}</span></p>
                      <p className="text-sm"><span className="text-gray-500">Location:</span> <span className="font-medium text-gray-900">{selectedDonation.location}</span></p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                      <Car className="h-4 w-4 mr-2 text-blue-500" />
                      Delivery Agent Details
                    </h3>
                    {selectedDonation.agent ? (
                      <div className="bg-blue-50/50 rounded-xl p-4 space-y-2 border border-blue-100">
                        <p className="text-sm"><span className="text-gray-500">Name:</span> <span className="font-medium text-gray-900">{selectedDonation.agent.name}</span></p>
                        <p className="text-sm"><span className="text-gray-500">Phone:</span> <span className="font-medium text-gray-900">{selectedDonation.agent.phone}</span></p>
                        <p className="text-sm"><span className="text-gray-500">Vehicle:</span> <span className="font-medium text-gray-900">{selectedDonation.agent.vehicle}</span></p>
                        <p className="text-sm"><span className="text-gray-500">Live GPS:</span> <span className="font-medium text-gray-900">{selectedDonation.agent.coords}</span></p>
                      </div>
                    ) : (
                      <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-500 flex items-center justify-center h-[120px] border border-dashed border-gray-200">
                        No agent assigned yet
                      </div>
                    )}
                  </div>
                </div>

                {selectedDonation.proofUrl && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                      <Camera className="h-4 w-4 mr-2 text-emerald-500" />
                      Proof of Delivery / Pickup
                    </h3>
                    <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={selectedDonation.proofUrl} alt="Proof of delivery" className="w-full h-48 object-cover" />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-end">
                <button 
                  onClick={() => setSelectedDonation(null)}
                  className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
