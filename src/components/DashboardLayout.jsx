import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Dashboard } from './Dashboard';
import { EmployeeManagement } from './EmployeeManagement';
import { LeaveManagement } from './LeaveManagement';
import { PayrollManagement } from './PayrollManagement';
import { PerformanceReview } from './PerformanceReview';
import { Recruitment } from './Recruitment';
import { EmployeePortal } from './EmployeePortal';
import { Reports } from './Reports';
import { navigationItems } from '../App';
import { UserAuth } from '../contexts/AuthContext';

export function DashboardLayout() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const navigate = useNavigate();
  const { signOut } = UserAuth();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'employees':
        return <EmployeeManagement />;
      case 'leave':
        return <LeaveManagement />;
      case 'payroll':
        return <PayrollManagement />;
      case 'performance':
        return <PerformanceReview />;
      case 'recruitment':
        return <Recruitment />;
      case 'portal':
        return <EmployeePortal />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        items={navigationItems}
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-auto">{renderPage()}</main>
    </div>
  );
}
