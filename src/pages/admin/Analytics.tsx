import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Calendar, 
  DollarSign, 
  Activity,
  Download,
  Filter,
  RefreshCw
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const AdminAnalytics: React.FC = () => {
  const { t } = useLanguage();
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('all');

  // Mock data
  const overviewStats = {
    totalRevenue: 125000,
    totalUsers: 1247,
    totalAppointments: 3456,
    totalConsultations: 2890,
    growthRate: 12.5,
    userSatisfaction: 4.8,
  };

  const revenueData = [
    { month: 'Jan', revenue: 85000, appointments: 120 },
    { month: 'Feb', revenue: 92000, appointments: 135 },
    { month: 'Mar', revenue: 105000, appointments: 150 },
    { month: 'Apr', revenue: 98000, appointments: 140 },
    { month: 'May', revenue: 112000, appointments: 160 },
    { month: 'Jun', revenue: 125000, appointments: 175 },
  ];

  const topSpecialties = [
    { name: 'General Medicine', consultations: 456, revenue: 45000, growth: 15.2 },
    { name: 'Cardiology', consultations: 234, revenue: 38000, growth: 8.7 },
    { name: 'Dermatology', consultations: 189, revenue: 25000, growth: 22.1 },
    { name: 'Pediatrics', consultations: 167, revenue: 20000, growth: 12.3 },
    { name: 'Orthopedics', consultations: 145, revenue: 18000, growth: 5.6 },
  ];

  const userGrowthData = [
    { month: 'Jan', newUsers: 45, totalUsers: 1200 },
    { month: 'Feb', newUsers: 52, totalUsers: 1252 },
    { month: 'Mar', newUsers: 38, totalUsers: 1290 },
    { month: 'Apr', newUsers: 67, totalUsers: 1357 },
    { month: 'May', newUsers: 43, totalUsers: 1400 },
    { month: 'Jun', newUsers: 58, totalUsers: 1458 },
  ];

  const regionalData = [
    { region: 'North India', users: 456, revenue: 45000, growth: 12.5 },
    { region: 'South India', users: 389, revenue: 38000, growth: 8.7 },
    { region: 'East India', users: 234, revenue: 25000, growth: 15.2 },
    { region: 'West India', users: 178, revenue: 20000, growth: 6.3 },
  ];

  const deviceStats = [
    { device: 'Mobile', percentage: 65, users: 810 },
    { device: 'Desktop', percentage: 25, users: 312 },
    { device: 'Tablet', percentage: 10, users: 125 },
  ];

  const getGrowthColor = (growth: number) => {
    if (growth > 15) return 'text-green-600';
    if (growth > 5) return 'text-blue-600';
    if (growth > 0) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <TrendingUp className="h-4 w-4" />;
    return <Activity className="h-4 w-4" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Comprehensive insights into platform performance</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            <RefreshCw className="h-4 w-4" />
            <span>Refresh</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Metrics</option>
              <option value="revenue">Revenue</option>
              <option value="users">Users</option>
              <option value="appointments">Appointments</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              <Filter className="h-4 w-4" />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">₹{overviewStats.totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-green-600">+{overviewStats.growthRate}% from last month</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{overviewStats.totalUsers.toLocaleString()}</p>
              <p className="text-sm text-blue-600">+8.2% from last month</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{overviewStats.totalAppointments.toLocaleString()}</p>
              <p className="text-sm text-purple-600">+15.3% from last month</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Activity className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">User Satisfaction</p>
              <p className="text-2xl font-bold text-gray-900">{overviewStats.userSatisfaction}/5</p>
              <p className="text-sm text-yellow-600">+0.2 from last month</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-primary-600 rounded-full"></div>
              <span className="text-sm text-gray-600">Revenue</span>
            </div>
          </div>
          <div className="space-y-4">
            {revenueData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{item.month}</span>
                <div className="flex-1 mx-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${(item.revenue / 125000) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-900">₹{item.revenue.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* User Growth */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">User Growth</h3>
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <span className="text-sm text-gray-600">New Users</span>
            </div>
          </div>
          <div className="space-y-4">
            {userGrowthData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{item.month}</span>
                <div className="flex-1 mx-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${(item.newUsers / 67) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.newUsers}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Specialties */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Top Medical Specialties</h3>
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View all
          </button>
        </div>
        <div className="space-y-4">
          {topSpecialties.map((specialty, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{specialty.name}</h4>
                <p className="text-sm text-gray-600">{specialty.consultations} consultations</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">₹{specialty.revenue.toLocaleString()}</p>
                <div className="flex items-center space-x-1">
                  {getGrowthIcon(specialty.growth)}
                  <span className={`text-sm ${getGrowthColor(specialty.growth)}`}>
                    +{specialty.growth}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Regional Performance */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Regional Performance</h3>
          </div>
          <div className="space-y-4">
            {regionalData.map((region, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">{region.region}</h4>
                  <p className="text-sm text-gray-600">{region.users} users</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">₹{region.revenue.toLocaleString()}</p>
                  <div className="flex items-center space-x-1">
                    {getGrowthIcon(region.growth)}
                    <span className={`text-sm ${getGrowthColor(region.growth)}`}>
                      +{region.growth}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Device Usage */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Device Usage</h3>
          </div>
          <div className="space-y-4">
            {deviceStats.map((device, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{device.device}</span>
                  <span className="text-sm text-gray-600">{device.percentage}% ({device.users} users)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      device.device === 'Mobile' ? 'bg-blue-500' :
                      device.device === 'Desktop' ? 'bg-green-500' : 'bg-purple-500'
                    }`}
                    style={{ width: `${device.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
