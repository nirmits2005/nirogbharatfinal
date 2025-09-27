import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Video, 
  Phone, 
  User, 
  Plus,
  Filter,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
  Stethoscope,
  FileText
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const DoctorAppointments: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'today' | 'upcoming' | 'past'>('today');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data
  const appointments = {
    today: [
      {
        id: 1,
        patient: 'John Doe',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        date: '2024-01-15',
        time: '9:00 AM',
        type: 'Video Consultation',
        status: 'confirmed',
        condition: 'Follow-up consultation',
        duration: '30 minutes',
        notes: 'Blood pressure monitoring',
        age: 45,
        gender: 'Male',
        prescription: 'Lisinopril 10mg daily',
        followUp: 'Schedule follow-up in 2 weeks'
      },
      {
        id: 2,
        patient: 'Jane Smith',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        date: '2024-01-15',
        time: '10:30 AM',
        type: 'In-Person',
        status: 'confirmed',
        condition: 'General checkup',
        duration: '45 minutes',
        notes: 'Annual health checkup',
        age: 32,
        gender: 'Female',
        prescription: 'Multivitamin daily',
        followUp: 'Next checkup in 6 months'
      },
      {
        id: 3,
        patient: 'Mike Johnson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        date: '2024-01-15',
        time: '2:00 PM',
        type: 'Video Consultation',
        status: 'pending',
        condition: 'New patient consultation',
        duration: '60 minutes',
        notes: 'Initial consultation',
        age: 28,
        gender: 'Male',
        prescription: '',
        followUp: ''
      },
    ],
    upcoming: [
      {
        id: 4,
        patient: 'Sarah Wilson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        date: '2024-01-16',
        time: '11:00 AM',
        type: 'In-Person',
        status: 'confirmed',
        condition: 'Prescription review',
        duration: '20 minutes',
        notes: 'Medication adjustment',
        age: 55,
        gender: 'Female',
      },
      {
        id: 5,
        patient: 'David Brown',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
        date: '2024-01-17',
        time: '3:00 PM',
        type: 'Video Consultation',
        status: 'confirmed',
        condition: 'Cardiac consultation',
        duration: '45 minutes',
        notes: 'Heart condition follow-up',
        age: 62,
        gender: 'Male',
      },
    ],
    past: [
      {
        id: 6,
        patient: 'Lisa Davis',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
        date: '2024-01-12',
        time: '2:30 PM',
        type: 'Video Consultation',
        status: 'completed',
        condition: 'Dermatology consultation',
        duration: '30 minutes',
        notes: 'Skin condition treatment',
        age: 38,
        gender: 'Female',
        prescription: 'Prescription #12345',
        followUp: '2024-01-26',
      },
    ],
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'Video Consultation' ? (
      <Video className="h-4 w-4" />
    ) : (
      <MapPin className="h-4 w-4" />
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Appointment Management</h1>
          <p className="text-gray-600">Manage your patient appointments and consultations</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            <Plus className="h-4 w-4" />
            <span>Add Slot</span>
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
              placeholder="Search patients, conditions, or notes..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          {showFilters && (
            <div className="flex flex-wrap gap-4">
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>All Types</option>
                <option>Video Consultation</option>
                <option>In-Person</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>All Status</option>
                <option>Confirmed</option>
                <option>Pending</option>
                <option>Completed</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { key: 'today', label: 'Today', count: appointments.today.length },
            { key: 'upcoming', label: 'Upcoming', count: appointments.upcoming.length },
            { key: 'past', label: 'Past', count: appointments.past.length },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.key
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
              <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                {tab.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {appointments[activeTab].length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No {activeTab} appointments</h3>
            <p className="mt-1 text-sm text-gray-500">
              {activeTab === 'today' 
                ? 'You have no appointments scheduled for today.'
                : `You have no ${activeTab} appointments.`
              }
            </p>
          </div>
        ) : (
          appointments[activeTab].map((appointment) => (
            <div key={appointment.id} className="card">
              <div className="flex items-start space-x-4">
                <img
                  className="h-12 w-12 rounded-full"
                  src={appointment.avatar}
                  alt={appointment.patient}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{appointment.patient}</h3>
                      <p className="text-sm text-gray-600">
                        {appointment.age} years, {appointment.gender} • {appointment.condition}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(appointment.status)}
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>{appointment.date || 'Today'}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{appointment.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      {getTypeIcon(appointment.type)}
                      <span>{appointment.type}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{appointment.duration}</span>
                    </div>
                  </div>

                  {appointment.notes && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Notes:</span> {appointment.notes}
                      </p>
                    </div>
                  )}

                  {appointment.prescription && (
                    <div className="mt-3">
                      <p className="text-sm text-primary-600">
                        <span className="font-medium">Prescription:</span> {appointment.prescription}
                      </p>
                    </div>
                  )}

                  {appointment.followUp && (
                    <div className="mt-3">
                      <p className="text-sm text-blue-600">
                        <span className="font-medium">Follow-up:</span> {appointment.followUp}
                      </p>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {appointment.status === 'confirmed' && appointment.type === 'Video Consultation' && (
                      <button className="flex items-center space-x-1 px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm">
                        <Video className="h-4 w-4" />
                        <span>Start Consultation</span>
                      </button>
                    )}
                    {appointment.status === 'confirmed' && appointment.type === 'In-Person' && (
                      <button className="flex items-center space-x-1 px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">
                        <Stethoscope className="h-4 w-4" />
                        <span>Begin Consultation</span>
                      </button>
                    )}
                    {appointment.status === 'pending' && (
                      <button className="flex items-center space-x-1 px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 text-sm">
                        <CheckCircle className="h-4 w-4" />
                        <span>Confirm Appointment</span>
                      </button>
                    )}
                    {appointment.status === 'completed' && (
                      <button className="flex items-center space-x-1 px-3 py-1 border border-primary-300 text-primary-700 rounded-lg hover:bg-primary-50 text-sm">
                        <FileText className="h-4 w-4" />
                        <span>View Prescription</span>
                      </button>
                    )}
                    <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                      <User className="h-4 w-4" />
                      <span>View Patient</span>
                    </button>
                    {appointment.status === 'pending' && (
                      <button className="flex items-center space-x-1 px-3 py-1 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 text-sm">
                        <XCircle className="h-4 w-4" />
                        <span>Cancel</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DoctorAppointments;
