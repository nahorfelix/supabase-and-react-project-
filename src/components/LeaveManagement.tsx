import { useState } from 'react';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, Plus } from 'lucide-react';

type LeaveRequest = {
  id: string;
  employeeName: string;
  leaveType: 'Annual' | 'Sick' | 'Personal' | 'Unpaid';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedDate: string;
};

const mockLeaveRequests: LeaveRequest[] = [
  {
    id: 'LR001',
    employeeName: 'Emma Wilson',
    leaveType: 'Sick',
    startDate: '2025-12-10',
    endDate: '2025-12-12',
    days: 3,
    reason: 'Medical appointment',
    status: 'Pending',
    appliedDate: '2025-12-08',
  },
  {
    id: 'LR002',
    employeeName: 'Mike Johnson',
    leaveType: 'Annual',
    startDate: '2025-12-20',
    endDate: '2025-12-27',
    days: 6,
    reason: 'Family vacation',
    status: 'Pending',
    appliedDate: '2025-11-25',
  },
  {
    id: 'LR003',
    employeeName: 'Sarah Chen',
    leaveType: 'Personal',
    startDate: '2025-11-28',
    endDate: '2025-11-28',
    days: 1,
    reason: 'Personal matter',
    status: 'Approved',
    appliedDate: '2025-11-20',
  },
  {
    id: 'LR004',
    employeeName: 'James Brown',
    leaveType: 'Annual',
    startDate: '2025-11-15',
    endDate: '2025-11-18',
    days: 4,
    reason: 'Thanksgiving break',
    status: 'Approved',
    appliedDate: '2025-11-01',
  },
];

const leaveBalance = [
  { type: 'Annual Leave', total: 20, used: 8, remaining: 12 },
  { type: 'Sick Leave', total: 12, used: 3, remaining: 9 },
  { type: 'Personal Leave', total: 5, used: 2, remaining: 3 },
];

export function LeaveManagement() {
  const [requests, setRequests] = useState<LeaveRequest[]>(mockLeaveRequests);
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All');
  const [showApplyModal, setShowApplyModal] = useState(false);

  const filteredRequests = filter === 'All' 
    ? requests 
    : requests.filter(req => req.status === filter);

  const handleApprove = (id: string) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: 'Approved' as const } : req
    ));
  };

  const handleReject = (id: string) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: 'Rejected' as const } : req
    ));
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-gray-900 mb-2">Leave Management</h2>
        <p className="text-gray-600">Manage employee leave requests and balances</p>
      </div>

      {/* Leave Balance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {leaveBalance.map((balance, index) => (
          <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
            <h4 className="text-gray-900 mb-4">{balance.type}</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total</span>
                <span className="text-gray-900">{balance.total} days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Used</span>
                <span className="text-gray-900">{balance.used} days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Remaining</span>
                <span className="text-green-600">{balance.remaining} days</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div 
                  className="bg-indigo-600 h-2 rounded-full" 
                  style={{ width: `${(balance.used / balance.total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex gap-2">
            {(['All', 'Pending', 'Approved', 'Rejected'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg ${
                  filter === status
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <button 
            onClick={() => setShowApplyModal(true)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Apply Leave
          </button>
        </div>
      </div>

      {/* Leave Requests Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Leave Type</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Dates</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Duration</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Reason</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredRequests.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{request.employeeName}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                      request.leaveType === 'Annual' ? 'bg-blue-100 text-blue-800' :
                      request.leaveType === 'Sick' ? 'bg-red-100 text-red-800' :
                      request.leaveType === 'Personal' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {request.leaveType}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {request.startDate} to {request.endDate}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{request.days} days</td>
                  <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">{request.reason}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs ${
                      request.status === 'Approved' ? 'bg-green-100 text-green-800' :
                      request.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {request.status === 'Approved' && <CheckCircle className="w-3 h-3" />}
                      {request.status === 'Rejected' && <XCircle className="w-3 h-3" />}
                      {request.status === 'Pending' && <Clock className="w-3 h-3" />}
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {request.status === 'Pending' && (
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleApprove(request.id)}
                          className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => handleReject(request.id)}
                          className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Apply Leave Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-gray-900">Apply for Leave</h3>
                <button 
                  onClick={() => setShowApplyModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Leave Type</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>Annual Leave</option>
                    <option>Sick Leave</option>
                    <option>Personal Leave</option>
                    <option>Unpaid Leave</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Start Date</label>
                    <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">End Date</label>
                    <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Reason</label>
                  <textarea 
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Please provide a reason for your leave..."
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowApplyModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
