import { useState } from 'react';
import { Download, DollarSign, TrendingUp, Users, Calendar } from 'lucide-react';

type PayrollRecord = {
  id: string;
  employeeName: string;
  employeeId: string;
  month: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  tax: number;
  netSalary: number;
  status: 'Processed' | 'Pending' | 'On Hold';
};

const mockPayrollRecords: PayrollRecord[] = [
  {
    id: 'PAY001',
    employeeName: 'Sarah Chen',
    employeeId: 'EMP001',
    month: 'November 2025',
    basicSalary: 95000,
    allowances: 5000,
    deductions: 2000,
    tax: 18000,
    netSalary: 80000,
    status: 'Processed',
  },
  {
    id: 'PAY002',
    employeeName: 'Mike Johnson',
    employeeId: 'EMP002',
    month: 'November 2025',
    basicSalary: 75000,
    allowances: 3000,
    deductions: 1500,
    tax: 14000,
    netSalary: 62500,
    status: 'Processed',
  },
  {
    id: 'PAY003',
    employeeName: 'Emma Wilson',
    employeeId: 'EMP003',
    month: 'November 2025',
    basicSalary: 72000,
    allowances: 3500,
    deductions: 1000,
    tax: 13500,
    netSalary: 61000,
    status: 'Pending',
  },
  {
    id: 'PAY004',
    employeeName: 'James Brown',
    employeeId: 'EMP004',
    month: 'November 2025',
    basicSalary: 68000,
    allowances: 3000,
    deductions: 1200,
    tax: 12600,
    netSalary: 57200,
    status: 'Processed',
  },
];

const payrollSummary = {
  totalPayroll: 260700,
  totalEmployees: 248,
  avgSalary: 65175,
  totalTax: 58100,
};

export function PayrollManagement() {
  const [records] = useState<PayrollRecord[]>(mockPayrollRecords);
  const [selectedMonth, setSelectedMonth] = useState('November 2025');

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-gray-900 mb-2">Payroll Management</h2>
        <p className="text-gray-600">Manage employee salaries and statutory calculations</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <h3 className="text-gray-900">${payrollSummary.totalPayroll.toLocaleString()}</h3>
          <p className="text-sm text-gray-600">Total Payroll</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-gray-900">{payrollSummary.totalEmployees}</h3>
          <p className="text-sm text-gray-600">Total Employees</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <h3 className="text-gray-900">${payrollSummary.avgSalary.toLocaleString()}</h3>
          <p className="text-sm text-gray-600">Average Salary</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-gray-900">${payrollSummary.totalTax.toLocaleString()}</h3>
          <p className="text-sm text-gray-600">Total Tax</p>
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-gray-400" />
            <select 
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>December 2025</option>
              <option>November 2025</option>
              <option>October 2025</option>
              <option>September 2025</option>
            </select>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Payslips
            </button>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              Process Payroll
            </button>
          </div>
        </div>
      </div>

      {/* Payroll Records Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Month</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Basic Salary</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Allowances</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Deductions</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Tax</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Net Salary</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {records.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-gray-900">{record.employeeName}</p>
                      <p className="text-sm text-gray-500">{record.employeeId}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{record.month}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">${record.basicSalary.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-green-600">+${record.allowances.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-red-600">-${record.deductions.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-red-600">-${record.tax.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">${record.netSalary.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                      record.status === 'Processed' ? 'bg-green-100 text-green-800' :
                      record.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      Payslip
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Statutory Compliance Section */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-gray-900 mb-4">Tax Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Federal Tax</span>
              <span className="text-gray-900">$35,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">State Tax</span>
              <span className="text-gray-900">$15,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Social Security</span>
              <span className="text-gray-900">$5,500</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Medicare</span>
              <span className="text-gray-900">$2,600</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-gray-900">Total Tax Liability</span>
              <span className="text-gray-900">${payrollSummary.totalTax.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-gray-900 mb-4">Payroll Breakdown</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Gross Salary</span>
              <span className="text-gray-900">$318,800</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Total Allowances</span>
              <span className="text-green-600">+$14,500</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Total Deductions</span>
              <span className="text-red-600">-$5,700</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Total Tax</span>
              <span className="text-red-600">-${payrollSummary.totalTax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="text-gray-900">Net Payroll</span>
              <span className="text-gray-900">${payrollSummary.totalPayroll.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
