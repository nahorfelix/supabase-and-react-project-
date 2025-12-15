import { Users, Calendar, Briefcase, TrendingUp, AlertCircle, Clock } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const stats = [
  { label: 'Total Employees', value: '248', change: '+12%', icon: Users, color: 'bg-blue-500' },
  { label: 'On Leave Today', value: '12', change: '-2%', icon: Calendar, color: 'bg-amber-500' },
  { label: 'Open Positions', value: '8', change: '+3', icon: Briefcase, color: 'bg-green-500' },
  { label: 'Avg Performance', value: '4.2', change: '+0.3', icon: TrendingUp, color: 'bg-purple-500' },
];

const attendanceData = [
  { month: 'Jan', present: 95, absent: 5 },
  { month: 'Feb', present: 93, absent: 7 },
  { month: 'Mar', present: 96, absent: 4 },
  { month: 'Apr', present: 94, absent: 6 },
  { month: 'May', present: 97, absent: 3 },
  { month: 'Jun', present: 95, absent: 5 },
];

const departmentData = [
  { name: 'Engineering', value: 85, color: '#3b82f6' },
  { name: 'Sales', value: 45, color: '#10b981' },
  { name: 'Marketing', value: 38, color: '#f59e0b' },
  { name: 'HR', value: 25, color: '#8b5cf6' },
  { name: 'Finance', value: 30, color: '#ef4444' },
  { name: 'Operations', value: 25, color: '#06b6d4' },
];

const recentActivities = [
  { id: 1, action: 'New employee onboarded', employee: 'Sarah Chen', time: '2 hours ago', type: 'success' },
  { id: 2, action: 'Leave request pending', employee: 'Mike Johnson', time: '3 hours ago', type: 'warning' },
  { id: 3, action: 'Performance review completed', employee: 'Emma Wilson', time: '5 hours ago', type: 'info' },
  { id: 4, action: 'Payroll processed', employee: 'All employees', time: '1 day ago', type: 'success' },
  { id: 5, action: 'New applicant', employee: 'John Doe', time: '2 days ago', type: 'info' },
];

const upcomingEvents = [
  { id: 1, title: 'Team Building Event', date: 'Dec 15, 2025', type: 'event' },
  { id: 2, title: 'Q4 Performance Reviews', date: 'Dec 20, 2025', type: 'review' },
  { id: 3, title: 'Year-end Payroll', date: 'Dec 28, 2025', type: 'payroll' },
  { id: 4, title: 'New Year Holiday', date: 'Jan 1, 2026', type: 'holiday' },
];

export function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-gray-900 mb-2">HR Dashboard</h2>
        <p className="text-gray-600">Welcome back! Here&apos;s what&apos;s happening with your organization.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-green-600">{stat.change}</span>
              </div>
              <h3 className="text-gray-900">{stat.value}</h3>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Attendance Trend */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-gray-900 mb-4">Attendance Trend (%)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="present" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Department Distribution */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-gray-900 mb-4">Department Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity & Events Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                <div className={`mt-1 w-2 h-2 rounded-full ${
                  activity.type === 'success' ? 'bg-green-500' : 
                  activity.type === 'warning' ? 'bg-amber-500' : 
                  'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.employee}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-gray-900 mb-4">Upcoming Events</h3>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{event.title}</p>
                  <p className="text-sm text-gray-600">{event.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
