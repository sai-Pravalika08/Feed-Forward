'use client';

import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', donations: 4000, requests: 2400 },
  { name: 'Tue', donations: 3000, requests: 1398 },
  { name: 'Wed', donations: 2000, requests: 9800 },
  { name: 'Thu', donations: 2780, requests: 3908 },
  { name: 'Fri', donations: 1890, requests: 4800 },
  { name: 'Sat', donations: 2390, requests: 3800 },
  { name: 'Sun', donations: 3490, requests: 4300 },
];

export function DashboardChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorDonations" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
        <Tooltip 
          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          labelStyle={{ color: '#374151', fontWeight: 600 }}
        />
        <Area type="monotone" dataKey="donations" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorDonations)" name="Donations" />
        <Area type="monotone" dataKey="requests" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorRequests)" name="Requests" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
