import { useState } from 'react';
import { User, Calendar, FileText, DollarSign, Award, Bell, Settings } from 'lucide-react';

const employeeData = {
  name: 'Sarah Chen',
  id: 'EMP001',
  email: 'sarah.chen@company.com',
  department: 'Engineering',
  position: 'Senior Developer',
  joinDate: '2023-01-15',
  manager: 'John Manager',
};

const leaveBalance = {
  annual: { total: 20, used: 8, remaining: 12 },
  sick: { total: 12, used: 3, remaining: 9 },
  personal: { total: 5, used: 2, remaining: 3 },
};

const recentPayslips = [
  { month: 'November 2025', amount: 80000, date: '2025-11-30' },
  { month: 'October 2025', amount: 80000, date: '2025-10-31' },
  { month: 'September 2025', amount: 80000, date: '2025-09-30' },
];

const notifications = [
  { id: 1, message: 'Your leave request has been approved', time: '2 hours ago', type: 'success' },
  { id: 2, message: 'Performance review scheduled for Dec 15', time: '1 day ago', type: 'info' },
  { id: 3, message: 'Payslip for November is available', time: '2 days ago', type: 'info' },
];

const upcomingLeaves = [
  { startDate: '2025-12-20', endDate: '2025-12-22', type: 'Annual Leave', status: 'Approved' },
];

export function EmployeePortal() {
  const [activeSection, setActiveSection] = useState<'overview' | 'profile' | 'leave' | 'payslips'>('overview');

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-gray-900 mb-2">Employee Self-Service Portal</h2>
        <p className="text-gray-600">Manage your profile, leave, and access important information</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-2xl">
            SC
          </div>
          <div className="flex-1">
            <h3 className="text-gray-900">{employeeData.name}</h3>
            <p className="text-gray-600">{employeeData.position} • {employeeData.department}</p>
            <p className="text-sm text-gray-500">Employee ID: {employeeData.id}</p>
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Edit Profile
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl border border-gray-200 mb-6">
        <div className="border-b border-gray-200">
          <div className="flex gap-4 px-6">
            <button
              onClick={() => setActiveSection('overview')}
              className={`py-4 border-b-2 transition-colors ${
                activeSection === 'overview'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveSection('profile')}
              className={`py-4 border-b-2 transition-colors ${
                activeSection === 'profile'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              My Profile
            </button>
            <button
              onClick={() => setActiveSection('leave')}
              className={`py-4 border-b-2 transition-colors ${
                activeSection === 'leave'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Leave
            </button>
            <button
              onClick={() => setActiveSection('payslips')}
              className={`py-4 border-b-2 transition-colors ${
                activeSection === 'payslips'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Payslips
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeSection === 'overview' && (
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <span className="text-sm text-gray-700">Leave Balance</span>
                  </div>
                  <p className="text-2xl text-gray-900">{leaveBalance.annual.remaining} days</p>
                  <p className="text-xs text-gray-600">Annual Leave Remaining</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-gray-700">Last Salary</span>
                  </div>
                  <p className="text-2xl text-gray-900">${recentPayslips[0].amount.toLocaleString()}</p>
                  <p className="text-xs text-gray-600">{recentPayslips[0].month}</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Award className="w-5 h-5 text-purple-600" />
                    <span className="text-sm text-gray-700">Performance</span>
                  </div>
                  <p className="text-2xl text-gray-900">4.5</p>
                  <p className="text-xs text-gray-600">Last Review Rating</p>
                </div>
              </div>

              {/* Notifications */}
              <div>
                <h4 className="text-gray-900 mb-4 flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Recent Notifications
                </h4>
                <div className="space-y-3">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className={`mt-1 w-2 h-2 rounded-full ${
                        notif.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{notif.message}</p>
                        <p className="text-xs text-gray-500">{notif.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Leaves */}
              {upcomingLeaves.length > 0 && (
                <div>
                  <h4 className="text-gray-900 mb-4">Upcoming Leaves</h4>
                  <div className="space-y-3">
                    {upcomingLeaves.map((leave, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div>
                          <p className="text-sm text-gray-900">{leave.type}</p>
                          <p className="text-sm text-gray-600">{leave.startDate} to {leave.endDate}</p>
                        </div>
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          {leave.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Profile Tab */}
          {activeSection === 'profile' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Full Name</label>
                  <p className="text-gray-900">{employeeData.name}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Employee ID</label>
                  <p className="text-gray-900">{employeeData.id}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Email</label>
                  <p className="text-gray-900">{employeeData.email}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Department</label>
                  <p className="text-gray-900">{employeeData.department}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Position</label>
                  <p className="text-gray-900">{employeeData.position}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Join Date</label>
                  <p className="text-gray-900">{employeeData.joinDate}</p>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Manager</label>
                  <p className="text-gray-900">{employeeData.manager}</p>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <h4 className="text-gray-900 mb-4">Documents</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <span className="text-sm text-gray-900">Employment Contract</span>
                    </div>
                    <button className="text-sm text-indigo-600 hover:text-indigo-700">Download</button>
                  </div>
                  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <span className="text-sm text-gray-900">ID Proof</span>
                    </div>
                    <button className="text-sm text-indigo-600 hover:text-indigo-700">Download</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Leave Tab */}
          {activeSection === 'leave' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h4 className="text-gray-900 mb-3">Annual Leave</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total</span>
                      <span className="text-gray-900">{leaveBalance.annual.total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Used</span>
                      <span className="text-gray-900">{leaveBalance.annual.used}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Remaining</span>
                      <span className="text-green-600">{leaveBalance.annual.remaining}</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full" 
                      style={{ width: `${(leaveBalance.annual.used / leaveBalance.annual.total) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h4 className="text-gray-900 mb-3">Sick Leave</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total</span>
                      <span className="text-gray-900">{leaveBalance.sick.total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Used</span>
                      <span className="text-gray-900">{leaveBalance.sick.used}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Remaining</span>
                      <span className="text-green-600">{leaveBalance.sick.remaining}</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full" 
                      style={{ width: `${(leaveBalance.sick.used / leaveBalance.sick.total) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg">
                  <h4 className="text-gray-900 mb-3">Personal Leave</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total</span>
                      <span className="text-gray-900">{leaveBalance.personal.total}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Used</span>
                      <span className="text-gray-900">{leaveBalance.personal.used}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Remaining</span>
                      <span className="text-green-600">{leaveBalance.personal.remaining}</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full" 
                      style={{ width: `${(leaveBalance.personal.used / leaveBalance.personal.total) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <button className="w-full px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                Apply for Leave
              </button>
            </div>
          )}

          {/* Payslips Tab */}
          {activeSection === 'payslips' && (
            <div className="space-y-4">
              <h4 className="text-gray-900">Recent Payslips</h4>
              {recentPayslips.map((payslip, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">{payslip.month}</p>
                      <p className="text-sm text-gray-600">{payslip.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-gray-900">${payslip.amount.toLocaleString()}</p>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
