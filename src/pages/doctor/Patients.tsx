import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  User, 
  Phone, 
  Mail, 
  Calendar, 
  Heart, 
  AlertTriangle,
  Eye,
  MessageCircle,
  FileText,
  Clock
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const DoctorPatients: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Mock data
  const patients = [
    {
      id: 1,
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      age: 45,
      gender: 'Male',
      phone: '+91 98765 43210',
      email: 'john.doe@email.com',
      bloodGroup: 'O+',
      lastVisit: '2024-01-10',
      nextAppointment: '2024-01-20',
      condition: 'Hypertension',
      status: 'Stable',
      allergies: ['Peanuts'],
      medicalHistory: ['Diabetes Type 2', 'High Blood Pressure'],
      emergencyContact: {
        name: 'Jane Doe',
        phone: '+91 98765 43211',
        relation: 'Spouse'
      },
      totalVisits: 12,
      lastPrescription: 'Prescription #12345',
    },
    {
      id: 2,
      name: 'Jane Smith',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      age: 32,
      gender: 'Female',
      phone: '+91 98765 43212',
      email: 'jane.smith@email.com',
      bloodGroup: 'A+',
      lastVisit: '2024-01-08',
      nextAppointment: '2024-01-25',
      condition: 'Diabetes Type 2',
      status: 'Improving',
      allergies: ['Shellfish'],
      medicalHistory: ['Diabetes Type 2'],
      emergencyContact: {
        name: 'Mike Smith',
        phone: '+91 98765 43213',
        relation: 'Husband'
      },
      totalVisits: 8,
      lastPrescription: 'Prescription #12344',
    },
    {
      id: 3,
      name: 'Mike Johnson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      age: 28,
      gender: 'Male',
      phone: '+91 98765 43214',
      email: 'mike.johnson@email.com',
      bloodGroup: 'B+',
      lastVisit: '2024-01-05',
      nextAppointment: '2024-01-18',
      condition: 'Cardiac Consultation',
      status: 'Under Treatment',
      allergies: [],
      medicalHistory: ['Heart Condition'],
      emergencyContact: {
        name: 'Sarah Johnson',
        phone: '+91 98765 43215',
        relation: 'Wife'
      },
      totalVisits: 5,
      lastPrescription: 'Prescription #12343',
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      age: 55,
      gender: 'Female',
      phone: '+91 98765 43216',
      email: 'sarah.wilson@email.com',
      bloodGroup: 'AB+',
      lastVisit: '2024-01-12',
      nextAppointment: '2024-01-22',
      condition: 'Dermatology',
      status: 'Stable',
      allergies: ['Latex'],
      medicalHistory: ['Skin Condition'],
      emergencyContact: {
        name: 'Tom Wilson',
        phone: '+91 98765 43217',
        relation: 'Son'
      },
      totalVisits: 15,
      lastPrescription: 'Prescription #12346',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Stable':
        return 'bg-green-100 text-green-800';
      case 'Improving':
        return 'bg-blue-100 text-blue-800';
      case 'Under Treatment':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.condition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || patient.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patient Management</h1>
          <p className="text-gray-600">View and manage your patient records</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            <User className="h-4 w-4" />
            <span>Add Patient</span>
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
              placeholder="Search patients by name or condition..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex space-x-4">
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Status</option>
              <option value="Stable">Stable</option>
              <option value="Improving">Improving</option>
              <option value="Under Treatment">Under Treatment</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              <Filter className="h-4 w-4" />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPatients.map((patient) => (
          <div key={patient.id} className="card">
            <div className="flex items-start space-x-4">
              <img
                className="h-16 w-16 rounded-full"
                src={patient.avatar}
                alt={patient.name}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">{patient.name}</h3>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(patient.status)}`}>
                    {patient.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{patient.age} years, {patient.gender}</p>
                <p className="text-sm text-gray-600">{patient.condition}</p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Phone className="h-4 w-4" />
                <span>{patient.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Mail className="h-4 w-4" />
                <span>{patient.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Heart className="h-4 w-4" />
                <span>{patient.bloodGroup}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Last Visit</p>
                  <p className="font-medium">{patient.lastVisit}</p>
                </div>
                <div>
                  <p className="text-gray-600">Total Visits</p>
                  <p className="font-medium">{patient.totalVisits}</p>
                </div>
              </div>
            </div>

            {patient.allergies.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Allergies</p>
                <div className="flex flex-wrap gap-1">
                  {patient.allergies.map((allergy, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      {allergy}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              <button className="flex items-center space-x-1 px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm">
                <Eye className="h-4 w-4" />
                <span>View Details</span>
              </button>
              <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                <MessageCircle className="h-4 w-4" />
                <span>Message</span>
              </button>
              <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                <FileText className="h-4 w-4" />
                <span>Prescription</span>
              </button>
            </div>

            {patient.nextAppointment && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2 text-sm text-blue-700">
                  <Calendar className="h-4 w-4" />
                  <span>Next Appointment: {patient.nextAppointment}</span>
                </div>
              </div>
            )}

            {patient.lastPrescription && (
              <div className="mt-2 p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2 text-sm text-green-700">
                  <FileText className="h-4 w-4" />
                  <span>Latest: {patient.lastPrescription}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredPatients.length === 0 && (
        <div className="text-center py-12">
          <User className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No patients found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search criteria or add a new patient.
          </p>
        </div>
      )}
    </div>
  );
};

export default DoctorPatients;
