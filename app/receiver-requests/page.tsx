'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Users, Clock, CheckCircle, AlertTriangle, Phone, ShieldCheck, HeartHandshake, X, Star, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type DonorDetails = {
  id: string;
  name: string;
  contact: string;
  pastDonations: number;
  rating: number;
  address: string;
};

type Request = {
  id: string;
  receiverName: string;
  type: 'Orphanage' | 'Slum Area' | 'Old Age Home' | 'Individual';
  peopleCount: number;
  urgency: 'High' | 'Medium' | 'Low';
  location: string;
  distance: string;
  timePosted: string;
  status: 'Pending' | 'Approved' | 'Fulfilled';
  verified: boolean;
  contact: string;
  targetDonor?: DonorDetails;
};

const mockDonors: Record<string, DonorDetails> = {
  'taj': { id: 'taj', name: 'Taj Hotel', contact: '+91 98765 00001', pastDonations: 1250, rating: 4.9, address: 'Banjara Hills, Hyderabad' },
  'fresh': { id: 'fresh', name: 'Fresh Bakery', contact: '+91 98765 00002', pastDonations: 820, rating: 4.8, address: 'Jubilee Hills, Hyderabad' },
  'techcorp': { id: 'techcorp', name: 'TechCorp Cafeteria', contact: '+91 98765 00003', pastDonations: 640, rating: 4.7, address: 'HITEC City, Hyderabad' },
  'paradise': { id: 'paradise', name: 'Paradise Biryani', contact: '+91 98765 00004', pastDonations: 510, rating: 4.6, address: 'Secunderabad' },
};

const initialRequests: Request[] = [
  { id: 'REQ-201', receiverName: 'Aashray Orphanage', type: 'Orphanage', peopleCount: 45, urgency: 'High', location: 'Secunderabad', distance: '2.5 km', timePosted: '15 mins ago', status: 'Pending', verified: true, contact: '+91 98765 43210', targetDonor: mockDonors['taj'] },
  { id: 'REQ-202', receiverName: 'Charminar Community', type: 'Slum Area', peopleCount: 120, urgency: 'High', location: 'Charminar', distance: '5.1 km', timePosted: '1 hour ago', status: 'Pending', verified: true, contact: '+91 91234 56789' },
  { id: 'REQ-203', receiverName: 'Sneha Old Age Home', type: 'Old Age Home', peopleCount: 30, urgency: 'Medium', location: 'Kukatpally', distance: '8.3 km', timePosted: '3 hours ago', status: 'Approved', verified: true, contact: '+91 99887 76655' },
  { id: 'REQ-204', receiverName: 'Ramesh (Daily Wager)', type: 'Individual', peopleCount: 5, urgency: 'High', location: 'Nampally', distance: '3.0 km', timePosted: '20 mins ago', status: 'Fulfilled', verified: false, contact: '+91 98765 11223' },
];

export default function ReceiverRequests() {
  const [requests, setRequests] = useState<Request[]>(initialRequests);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showNewRequestForm, setShowNewRequestForm] = useState(false);
  const [selectedDonor, setSelectedDonor] = useState<DonorDetails | null>(null);

  const handleAccept = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
    alert('Request Approved! A delivery agent will be assigned shortly to pick up the food from your location.');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleCreateRequest = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const donorId = formData.get('donorId') as string;
    
    const newReq: Request = {
      id: `REQ-${Math.floor(Math.random() * 1000) + 300}`,
      receiverName: 'New Logged-in Receiver',
      type: 'Individual',
      peopleCount: Number(formData.get('peopleCount')) || 10,
      urgency: (formData.get('urgency') as any) || 'High',
      location: 'Your Current Location',
      distance: '0.0 km',
      timePosted: 'Just now',
      status: 'Pending',
      verified: true,
      contact: '+91 90000 00000',
      targetDonor: donorId ? mockDonors[donorId] : undefined
    };
    setRequests([newReq, ...requests]);
    setShowNewRequestForm(false);
  };

  return (
    <div className="p-8 w-full space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Receiver Requests</h1>
          <p className="text-gray-500 mt-1">View live food requests from nearby people in need and donate directly.</p>
        </div>
        {!isLoggedIn ? (
          <form onSubmit={handleLogin} className="flex gap-2 w-full md:w-auto">
            <input type="text" placeholder="Receiver Phone/ID" className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-emerald-500 focus:border-emerald-500 flex-1 md:w-48" required />
            <button type="submit" className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm whitespace-nowrap">
              Login as Receiver
            </button>
          </form>
        ) : (
          <div className="flex gap-3 items-center w-full md:w-auto justify-between md:justify-end">
            <span className="text-sm font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full flex items-center">
              <CheckCircle className="h-4 w-4 mr-1.5" /> Logged in
            </span>
            <button 
              onClick={() => setShowNewRequestForm(!showNewRequestForm)}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm whitespace-nowrap"
            >
              {showNewRequestForm ? 'Cancel' : 'Request Food'}
            </button>
          </div>
        )}
      </div>

      {showNewRequestForm && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-xl shadow-sm border border-emerald-100"
        >
          <h2 className="text-lg font-bold text-gray-900 mb-4">Create Food Request</h2>
          <form onSubmit={handleCreateRequest} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Number of People</label>
              <input type="number" name="peopleCount" min="1" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Urgency</label>
              <select name="urgency" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm">
                <option value="High">High (Need within 2 hours)</option>
                <option value="Medium">Medium (Need today)</option>
                <option value="Low">Low (Need tomorrow)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Specific Donor (Optional)</label>
              <select name="donorId" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm">
                <option value="">Any Available Donor</option>
                <option value="taj">Taj Hotel</option>
                <option value="fresh">Fresh Bakery</option>
                <option value="techcorp">TechCorp Cafeteria</option>
                <option value="paradise">Paradise Biryani</option>
              </select>
            </div>
            <div className="flex items-end">
              <button type="submit" className="w-full bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
                Submit Request
              </button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {requests.map((req, idx) => (
          <motion.div 
            key={req.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
              "bg-white rounded-xl shadow-sm border p-6 flex flex-col hover:shadow-md transition-shadow",
              req.status === 'Approved' ? "border-emerald-200 bg-emerald-50/30" : 
              req.status === 'Fulfilled' ? "border-blue-200 bg-blue-50/30" : 
              "border-gray-100"
            )}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-900">{req.receiverName}</h3>
                  {req.verified && (
                    <span title="Verified Receiver"><ShieldCheck className="h-4 w-4 text-blue-500" /></span>
                  )}
                </div>
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                  {req.type}
                </span>
              </div>
              <span className={cn(
                "px-2.5 py-1 rounded-full text-xs font-medium border flex items-center",
                req.urgency === 'High' ? "bg-rose-50 text-rose-700 border-rose-200" :
                req.urgency === 'Medium' ? "bg-amber-50 text-amber-700 border-amber-200" :
                "bg-emerald-50 text-emerald-700 border-emerald-200"
              )}>
                {req.urgency === 'High' && <AlertTriangle className="h-3 w-3 mr-1" />}
                {req.urgency} Urgency
              </span>
            </div>

            <div className="space-y-3 flex-1">
              <div className="flex items-center text-sm text-gray-600">
                <Users className="h-4 w-4 mr-2 text-gray-400" />
                Food needed for: <span className="font-medium text-gray-900 ml-1">{req.peopleCount} people</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                Location: <span className="font-medium text-gray-900 ml-1">{req.location} ({req.distance})</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-2 text-gray-400" />
                Posted: <span className="text-gray-900 ml-1">{req.timePosted}</span>
              </div>
              {req.status === 'Approved' && (
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="h-4 w-4 mr-2 text-gray-400" />
                  Contact: <span className="font-medium text-gray-900 ml-1">{req.contact}</span>
                </div>
              )}
              {req.targetDonor && (
                <div className="flex items-center text-sm text-gray-600 mt-2 p-2 bg-emerald-50 rounded-lg border border-emerald-100">
                  <Building2 className="h-4 w-4 mr-2 text-emerald-600" />
                  Requested from: 
                  <button 
                    onClick={() => setSelectedDonor(req.targetDonor!)}
                    className="font-medium text-emerald-700 ml-1 hover:underline"
                  >
                    {req.targetDonor.name}
                  </button>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              {req.status === 'Pending' ? (
                <button 
                  onClick={() => handleAccept(req.id)}
                  className="w-full bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm flex items-center justify-center"
                >
                  <HeartHandshake className="h-4 w-4 mr-2" />
                  Accept & Donate Food
                </button>
              ) : req.status === 'Approved' ? (
                <div className="w-full bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approved - Agent Assigned
                </div>
              ) : (
                <div className="w-full bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Fulfilled
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Donor Details Modal */}
      <AnimatePresence>
        {selectedDonor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedDonor.name}</h2>
                    <div className="flex items-center text-sm text-amber-500">
                      <Star className="h-3 w-3 mr-1 fill-amber-500" />
                      {selectedDonor.rating} Rating
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedDonor(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 mr-3 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Address</p>
                      <p className="text-sm text-gray-500">{selectedDonor.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-5 w-5 mr-3 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Contact</p>
                      <p className="text-sm text-gray-500">{selectedDonor.contact}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <HeartHandshake className="h-5 w-5 mr-3 text-emerald-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Impact</p>
                      <p className="text-sm text-emerald-600 font-medium">{selectedDonor.pastDonations} Past Donations</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-end">
                <button 
                  onClick={() => setSelectedDonor(null)}
                  className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
