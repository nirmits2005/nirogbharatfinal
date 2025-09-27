import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Calendar, 
  MessageCircle, 
  FileText, 
  Users, 
  BarChart3, 
  Bell,
  User,
  Stethoscope,
  ClipboardList,
  Shield,
  Settings
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const getNavigationItems = () => {
    if (!user) return [];

    switch (user.role) {
      case 'patient':
        return [
          { name: t('dashboard'), href: '/patient/dashboard', icon: Home },
          { name: t('appointments'), href: '/patient/appointments', icon: Calendar },
          { name: t('consultations'), href: '/patient/consultations', icon: MessageCircle },
          { name: t('prescriptions'), href: '/patient/prescriptions', icon: FileText },
          { name: t('profile'), href: '/patient/profile', icon: User },
        ];
      case 'doctor':
        return [
          { name: t('dashboard'), href: '/doctor/dashboard', icon: Home },
          { name: t('appointments'), href: '/doctor/appointments', icon: Calendar },
          { name: t('patients'), href: '/doctor/patients', icon: Users },
          { name: t('prescriptions'), href: '/doctor/prescriptions', icon: FileText },
        ];
      case 'admin':
        return [
          { name: t('dashboard'), href: '/admin/dashboard', icon: Home },
          { name: t('users'), href: '/admin/users', icon: Users },
          { name: t('analytics'), href: '/admin/analytics', icon: BarChart3 },
          { name: t('notifications'), href: '/admin/notifications', icon: Bell },
        ];
      default:
        return [];
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <div className="flex flex-col w-64 bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="flex items-center h-16 px-6 border-b border-gray-200">
        <div className="flex items-center">
          <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">N</span>
          </div>
          <span className="ml-2 text-xl font-bold text-gray-900">NirogBharat</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Icon className="mr-3 h-5 w-5 flex-shrink-0" />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* User info */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <img
            className="h-10 w-10 rounded-full"
            src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=ef4444&color=fff`}
            alt={user?.name}
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
