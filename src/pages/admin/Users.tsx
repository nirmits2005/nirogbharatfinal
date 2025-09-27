import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  User, 
  UserCheck, 
  UserX, 
  Mail, 
  Phone, 
  Calendar,
  Shield,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const AdminUsers: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedRole, setSelectedRole] = useState('all');

  // Mock data
  const users = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+91 98765 43210',
      role: 'doctor',
      status: 'verified',
      joinDate: '2023-06-15',
      lastActive: '2024-01-15',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      specialty: 'Cardiology',
      licenseNumber: 'MD-12345',
      totalPatients: 156,
      rating: 4.9,
    },
    {
      id: 2,
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+91 98765 43211',
      role: 'patient',
      status: 'verified',
      joinDate: '2023-08-20',
      lastActive: '2024-01-14',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      age: 45,
      gender: 'Male',
      bloodGroup: 'O+',
    },
    {
      id: 3,
      name: 'Dr. Michael Chen',
      email: 'michael.chen@email.com',
      phone: '+91 98765 43212',
      role: 'doctor',
      status: 'pending',
      joinDate: '2024-01-10',
      lastActive: '2024-01-12',
      avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face',
      specialty: 'General Medicine',
      licenseNumber: 'MD-12346',
      totalPatients: 89,
      rating: 4.8,
    },
    {
      id: 4,
      name: 'Jane Smith',
      email: 'jane.smith@email.com',
      phone: '+91 98765 43213',
      role: 'patient',
      status: 'verified',
      joinDate: '2023-09-05',
      lastActive: '2024-01-13',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      age: 32,
      gender: 'Female',
      bloodGroup: 'A+',
    },
    {
      id: 5,
      name: 'Dr. Emily Davis',
      email: 'emily.davis@email.com',
      phone: '+91 98765 43214',
      role: 'doctor',
      status: 'suspended',
      joinDate: '2023-05-12',
      lastActive: '2024-01-05',
      avatar: 'https://images.unsplash.com/photo-1594824388852-7b0a0b0b0b0b?w=150&h=150&fit=crop&crop=face',
      specialty: 'Dermatology',
      licenseNumber: 'MD-12347',
      totalPatients: 67,
      rating: 4.7,
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'suspended':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <User className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'suspended':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'doctor':
        return <UserCheck className="h-4 w-4" />;
      case 'patient':
        return <User className="h-4 w-4" />;
      case 'admin':
        return <Shield className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedFilter === 'all' || user.status === selectedFilter;
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    return matchesSearch && matchesStatus && matchesRole;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage doctors, patients, and system users</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            <User className="h-4 w-4" />
            <span>Add User</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex space-x-4">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Roles</option>
              <option value="doctor">Doctors</option>
              <option value="patient">Patients</option>
              <option value="admin">Admins</option>
            </select>
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Status</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              <Filter className="h-4 w-4" />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Users List */}
      <div className="space-y-4">
        {filteredUsers.map((user) => (
          <div key={user.id} className="card">
            <div className="flex items-start space-x-4">
              <img
                className="h-16 w-16 rounded-full"
                src={user.avatar}
                alt={user.name}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{user.name}</h3>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(user.status)}
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>Joined: {user.joinDate}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>Last active: {user.lastActive}</span>
                  </div>
                </div>

                {/* Role-specific information */}
                {user.role === 'doctor' && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Specialty</p>
                        <p className="font-medium">{user.specialty}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">License Number</p>
                        <p className="font-medium">{user.licenseNumber}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Total Patients</p>
                        <p className="font-medium">{user.totalPatients}</p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <p className="text-sm text-gray-600">Rating: {user.rating}/5</p>
                    </div>
                  </div>
                )}

                {user.role === 'patient' && (
                  <div className="mt-3 p-3 bg-green-50 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Age</p>
                        <p className="font-medium">{user.age} years</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Gender</p>
                        <p className="font-medium">{user.gender}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Blood Group</p>
                        <p className="font-medium">{user.bloodGroup}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  <button className="flex items-center space-x-1 px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm">
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                    <Edit className="h-4 w-4" />
                    <span>Edit</span>
                  </button>
                  {user.status === 'pending' && (
                    <button className="flex items-center space-x-1 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">
                      <CheckCircle className="h-4 w-4" />
                      <span>Verify</span>
                    </button>
                  )}
                  {user.status === 'verified' && (
                    <button className="flex items-center space-x-1 px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 text-sm">
                      <XCircle className="h-4 w-4" />
                      <span>Suspend</span>
                    </button>
                  )}
                  {user.status === 'suspended' && (
                    <button className="flex items-center space-x-1 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">
                      <CheckCircle className="h-4 w-4" />
                      <span>Reactivate</span>
                    </button>
                  )}
                  <button className="flex items-center space-x-1 px-3 py-1 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 text-sm">
                    <Trash2 className="h-4 w-4" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-12">
          <User className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No users found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search criteria or add a new user.
          </p>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
