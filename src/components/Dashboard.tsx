import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Users, Calendar, TrendingUp, Briefcase, ShoppingBag } from 'lucide-react';
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

export function Dashboard() {
  const [stats, setStats] = useState({ employees: 0, jobs: 0, leaves: 0 });
  const [loading, setLoading] = useState(true);

  // Chart Data
  const attendanceData = [
    { name: 'Mon', value: 15 }, { name: 'Feb', value: 160 },
    { name: 'May', value: 35 }, { name: 'Jun', value: 25 }, { name: 'Jul', value: 30 },
  ];

  const hireData = [
    { name: 'Jan', value: 25 }, { name: 'Apr', value: 15 }, { name: 'May', value: 85 },
  ];

  useEffect(() => {
    async function fetchLiveStats() {
      try {
        setLoading(true);
        // Live counts from Supabase tables
        const { count: empCount } = await supabase.from('Employee').select('*', { count: 'exact', head: true });
        const { count: jobCount } = await supabase.from('job_posting').select('*', { count: 'exact', head: true });
        const { count: leaveCount } = await supabase.from('Leave_request').select('*', { count: 'exact', head: true });

        setStats({ employees: empCount || 0, jobs: jobCount || 0, leaves: leaveCount || 0 });
      } finally {
        setLoading(false);
      }
    }
    fetchLiveStats();
  }, []);

  return (
    <div style={{ padding: '32px', backgroundColor: '#f9fafb', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1e293b', margin: '0' }}>HR Dashboard</h1>
        <p style={{ color: '#64748b', margin: '4px 0 0 0' }}>Welcome back! Here's what's happening with your organization.</p>
      </header>

      {/* Top Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '24px' }}>
        <StatCard 
          icon={<Users size={22} />} 
          label="Total Employees" 
          value={stats.employees} 
          trend="+12%" 
          trendColor="#10b981"
          color="#3b82f6" 
          loading={loading}
        />
        <StatCard 
          icon={<Calendar size={22} />} 
          label="On Leave Today" 
          value={stats.leaves} 
          trend="-3%" 
          trendColor="#10b981"
          color="#f59e0b" 
          loading={loading}
        />
        <StatCard 
          icon={<TrendingUp size={22} />} 
          label="Avg Performance" 
          value="4.1" 
          trend="-2%" 
          trendColor="#f43f5e"
          color="#a855f7" 
          loading={loading}
          secondaryTrend="-28"
        />
      </div>

      {/* Bottom Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '16px' }}>
           <div style={{ padding: '12px', backgroundColor: '#f1f5f9', borderRadius: '12px', color: '#94a3b8' }}>
             <ShoppingBag size={22} />
           </div>
           <div>
             <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
               <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#1e293b' }}>5.80</span>
               <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#f43f5e', marginLeft: '40px' }}>+2%</span>
             </div>
             <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0' }}>Open Positions <span style={{ color: '#f43f5e' }}>▲ trend 6or</span></p>
           </div>
        </div>
        <StatCard 
          icon={<Briefcase size={22} />} 
          label="Open Positions" 
          value={stats.jobs} 
          trend="+3" 
          trendColor="#10b981"
          color="#10b981" 
          loading={loading}
          secondaryTrend="+3"
        />
        <StatCard 
          icon={<ShoppingBag size={22} />} 
          label="Avg Hipline" 
          value="9" 
          trend="+0.3" 
          trendColor="#10b981"
          color="#10b981" 
          loading={loading}
        />
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
        <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
          <h3 style={{ fontWeight: 'bold', color: '#334155', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3b82f6' }}></div> Attendance Trend (%)
          </h3>
          <div style={{ height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={0.1} fill="#3b82f6" dot={{ r: 4, fill: '#fff', stroke: '#3b82f6', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
          <h3 style={{ fontWeight: 'bold', color: '#334155', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }}></div> New Hires per Month
          </h3>
          <div style={{ height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hireData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} barSize={45} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, trendColor, color, loading, secondaryTrend }: any) {
  return (
    <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
        <div style={{ padding: '14px', borderRadius: '12px', backgroundColor: color, color: 'white', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
          {icon}
        </div>
        <div style={{ textAlign: 'right' }}>
           <span style={{ fontSize: '14px', fontWeight: 'bold', color: trendColor }}>{trend}</span>
           {secondaryTrend && <div style={{ fontSize: '10px', color: '#f43f5e', fontWeight: 'bold', marginTop: '4px' }}>{secondaryTrend}</div>}
        </div>
      </div>
      <div>
        <h2 style={{ fontSize: '24px', fontWeight: '900', color: '#1e293b', margin: '0', letterSpacing: '-0.025em' }}>
          {loading ? "..." : value}
        </h2>
        <p style={{ color: '#94a3b8', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', margin: '4px 0 0 0', letterSpacing: '0.05em' }}>{label}</p>
      </div>
    </div>
  );
}