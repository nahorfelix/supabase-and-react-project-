import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { EmployeeManagement } from './components/EmployeeManagement';
import { LeaveManagement } from './components/LeaveManagement';
import { PayrollManagement } from './components/PayrollManagement';
import { PerformanceReview } from './components/PerformanceReview';
import { Recruitment } from './components/Recruitment';
import { EmployeePortal } from './components/EmployeePortal';
import { Reports } from './components/Reports';
import { Sidebar } from './components/Sidebar';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { ForgotPassword } from './components/ForgotPassword';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Wallet, 
  Target, 
  Briefcase, 
  UserCircle, 
  BarChart3 
} from 'lucide-react';

export type NavigationItem = {
  id: string;
  label: string;
  icon: typeof LayoutDashboard;
};

export const navigationItems: NavigationItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'employees', label: 'Employees', icon: Users },
  { id: 'leave', label: 'Leave Management', icon: Calendar },
  { id: 'payroll', label: 'Payroll', icon: Wallet },
  { id: 'performance', label: 'Performance', icon: Target },
  { id: 'recruitment', label: 'Recruitment', icon: Briefcase },
  { id: 'portal', label: 'My Portal', icon: UserCircle },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'register' | 'forgot'>('login');

  // Authentication handlers
  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleRegister = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthView('login');
  };

  // If not authenticated, show auth pages
  if (!isAuthenticated) {
    if (authView === 'login') {
      return (
        <Login
          onLogin={handleLogin}
          onSwitchToRegister={() => setAuthView('register')}
          onForgotPassword={() => setAuthView('forgot')}
        />
      );
    }
    if (authView === 'register') {
      return (
        <Register
          onRegister={handleRegister}
          onSwitchToLogin={() => setAuthView('login')}
        />
      );
    }
    if (authView === 'forgot') {
      return (
        <ForgotPassword
          onBackToLogin={() => setAuthView('login')}
        />
      );
    }
  }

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
      <main className="flex-1 overflow-auto">
        {renderPage()}
      </main>
    </div>
  );
}