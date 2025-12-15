import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, Calendar, TrendingUp, Users, DollarSign } from 'lucide-react';

const headcountTrend = [
  { month: 'Jan', employees: 220 },
  { month: 'Feb', employees: 225 },
  { month: 'Mar', employees: 230 },
  { month: 'Apr', employees: 235 },
  { month: 'May', employees: 240 },
  { month: 'Jun', employees: 245 },
  { month: 'Jul', employees: 248 },
];

const departmentHeadcount = [
  { name: 'Engineering', value: 85, color: '#3b82f6' },
  { name: 'Sales', value: 45, color: '#10b981' },
  { name: 'Marketing', value: 38, color: '#f59e0b' },
  { name: 'HR', value: 25, color: '#8b5cf6' },
  { name: 'Finance', value: 30, color: '#ef4444' },
  { name: 'Operations', value: 25, color: '#06b6d4' },
];

const attritionData = [
  { month: 'Jan', attrition: 2.1 },
  { month: 'Feb', attrition: 1.8 },
  { month: 'Mar', attrition: 2.5 },
  { month: 'Apr', attrition: 1.9 },
  { month: 'May', attrition: 2.2 },
  { month: 'Jun', attrition: 1.7 },
  { month: 'Jul', attrition: 1.5 },
];

const payrollTrend = [
  { month: 'Jan', amount: 245000 },
  { month: 'Feb', amount: 248000 },
  { month: 'Mar', amount: 252000 },
  { month: 'Apr', amount: 255000 },
  { month: 'May', amount: 258000 },
  { month: 'Jun', amount: 260000 },
  { month: 'Jul', amount: 260700 },
];

const leaveTypeDistribution = [
  { type: 'Annual', count: 145, color: '#3b82f6' },
  { type: 'Sick', count: 89, color: '#ef4444' },
  { type: 'Personal', count: 54, color: '#8b5cf6' },
  { type: 'Unpaid', count: 12, color: '#6b7280' },
];

const performanceDistribution = [
  { rating: '5.0', count: 42 },
  { rating: '4.5', count: 68 },
  { rating: '4.0', count: 85 },
  { rating: '3.5', count: 35 },
  { rating: '3.0', count: 12 },
];

export function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState('2025');

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-gray-900 mb-2">Reports & Analytics</h2>
        <p className="text-gray-600">Comprehensive HR analytics and insights</p>
      </div>

      {/* Controls */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-gray-400" />
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>2025</option>
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export All Reports
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm text-gray-600">Total Employees</span>
          </div>
          <h3 className="text-gray-900">248</h3>
          <p className="text-sm text-green-600">+5.1% from last year</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-red-600" />
            </div>
            <span className="text-sm text-gray-600">Attrition Rate</span>
          </div>
          <h3 className="text-gray-900">1.5%</h3>
          <p className="text-sm text-green-600">-0.6% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm text-gray-600">Avg Salary</span>
          </div>
          <h3 className="text-gray-900">$65,175</h3>
          <p className="text-sm text-green-600">+3.2% from last year</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-sm text-gray-600">Avg Performance</span>
          </div>
          <h3 className="text-gray-900">4.2 / 5.0</h3>
          <p className="text-sm text-green-600">+0.3 from last quarter</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Headcount Trend */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Headcount Trend</h3>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={headcountTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="employees" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Department Distribution */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Department Distribution</h3>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={departmentHeadcount}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentHeadcount.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Attrition Rate */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Attrition Rate (%)</h3>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={attritionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="attrition" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Payroll Trend */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Payroll Trend ($)</h3>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={payrollTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Leave Distribution */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Leave Type Distribution</h3>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={leaveTypeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ type, percent }) => `${type} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {leaveTypeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Distribution */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">Performance Distribution</h3>
            <button className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={performanceDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="rating" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-gray-900">Department Summary</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Headcount</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Avg Salary</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Attrition %</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Avg Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">Engineering</td>
                <td className="px-6 py-4 text-sm text-gray-900">85</td>
                <td className="px-6 py-4 text-sm text-gray-900">$92,500</td>
                <td className="px-6 py-4 text-sm text-gray-900">1.2%</td>
                <td className="px-6 py-4 text-sm text-gray-900">4.3</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">Sales</td>
                <td className="px-6 py-4 text-sm text-gray-900">45</td>
                <td className="px-6 py-4 text-sm text-gray-900">$68,000</td>
                <td className="px-6 py-4 text-sm text-gray-900">2.1%</td>
                <td className="px-6 py-4 text-sm text-gray-900">4.1</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">Marketing</td>
                <td className="px-6 py-4 text-sm text-gray-900">38</td>
                <td className="px-6 py-4 text-sm text-gray-900">$65,000</td>
                <td className="px-6 py-4 text-sm text-gray-900">1.8%</td>
                <td className="px-6 py-4 text-sm text-gray-900">4.2</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">HR</td>
                <td className="px-6 py-4 text-sm text-gray-900">25</td>
                <td className="px-6 py-4 text-sm text-gray-900">$62,000</td>
                <td className="px-6 py-4 text-sm text-gray-900">1.0%</td>
                <td className="px-6 py-4 text-sm text-gray-900">4.4</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">Finance</td>
                <td className="px-6 py-4 text-sm text-gray-900">30</td>
                <td className="px-6 py-4 text-sm text-gray-900">$70,000</td>
                <td className="px-6 py-4 text-sm text-gray-900">1.5%</td>
                <td className="px-6 py-4 text-sm text-gray-900">4.0</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">Operations</td>
                <td className="px-6 py-4 text-sm text-gray-900">25</td>
                <td className="px-6 py-4 text-sm text-gray-900">$58,000</td>
                <td className="px-6 py-4 text-sm text-gray-900">1.6%</td>
                <td className="px-6 py-4 text-sm text-gray-900">4.1</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
