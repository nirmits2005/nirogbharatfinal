import React, { useState } from 'react';
import { 
  MessageCircle, 
  Video, 
  Phone, 
  FileText, 
  Calendar, 
  Clock, 
  User,
  Search,
  Filter,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const Consultations: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'active' | 'completed' | 'scheduled'>('active');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data
  const consultations = {
    active: [
      {
        id: 1,
        doctor: 'Dr. Sarah Johnson',
        specialty: 'Cardiology',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
        type: 'Video Consultation',
        status: 'in_progress',
        startTime: '10:00 AM',
        duration: '30 minutes',
        condition: 'Follow-up consultation',
        notes: 'Blood pressure monitoring',
        lastMessage: 'How are you feeling today?',
        lastMessageTime: '10:05 AM',
      },
      {
        id: 2,
        doctor: 'Dr. Michael Chen',
        specialty: 'General Medicine',
        avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face',
        type: 'Chat Consultation',
        status: 'waiting',
        startTime: '2:30 PM',
        duration: '45 minutes',
        condition: 'General checkup',
        notes: 'Annual health checkup',
        lastMessage: 'Please describe your symptoms',
        lastMessageTime: '2:35 PM',
      },
    ],
    completed: [
      {
        id: 3,
        doctor: 'Dr. Sarah Johnson',
        specialty: 'Cardiology',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
        type: 'Video Consultation',
        status: 'completed',
        date: '2024-01-10',
        duration: '30 minutes',
        condition: 'Blood pressure check',
        notes: 'Prescription provided',
        prescription: 'Prescription #12345',
        followUp: '2024-02-10',
        rating: 5,
      },
      {
        id: 4,
        doctor: 'Dr. Emily Davis',
        specialty: 'Dermatology',
        avatar: 'https://images.unsplash.com/photo-1594824388852-7b0a0b0b0b0b?w=150&h=150&fit=crop&crop=face',
        type: 'Chat Consultation',
        status: 'completed',
        date: '2024-01-08',
        duration: '20 minutes',
        condition: 'Skin condition consultation',
        notes: 'Treatment plan provided',
        prescription: 'Prescription #12344',
        followUp: '2024-01-22',
        rating: 4,
      },
    ],
    scheduled: [
      {
        id: 5,
        doctor: 'Dr. Sarah Johnson',
        specialty: 'Cardiology',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
        type: 'Video Consultation',
        status: 'scheduled',
        date: '2024-01-20',
        time: '11:00 AM',
        duration: '30 minutes',
        condition: 'Follow-up consultation',
        notes: 'Medication review',
      },
    ],
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in_progress':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'waiting':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'scheduled':
        return <Calendar className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_progress':
        return 'bg-green-100 text-green-800';
      case 'waiting':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'Video Consultation' ? (
      <Video className="h-4 w-4" />
    ) : type === 'Chat Consultation' ? (
      <MessageCircle className="h-4 w-4" />
    ) : (
      <Phone className="h-4 w-4" />
    );
  };

  const filteredConsultations = consultations[activeTab].filter((consultation: any) =>
    consultation.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    consultation.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Consultations</h1>
          <p className="text-gray-600">Manage your medical consultations</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            <MessageCircle className="h-4 w-4" />
            <span>Start Consultation</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search consultations by doctor or condition..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { key: 'active', label: 'Active', count: consultations.active.length },
            { key: 'completed', label: 'Completed', count: consultations.completed.length },
            { key: 'scheduled', label: 'Scheduled', count: consultations.scheduled.length },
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

      {/* Consultations List */}
      <div className="space-y-4">
        {filteredConsultations.length === 0 ? (
          <div className="text-center py-12">
            <MessageCircle className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No {activeTab} consultations</h3>
            <p className="mt-1 text-sm text-gray-500">
              {activeTab === 'active' 
                ? 'You have no active consultations at the moment.'
                : `You have no ${activeTab} consultations.`
              }
            </p>
          </div>
        ) : (
          filteredConsultations.map((consultation: any) => (
            <div key={consultation.id} className="card">
              <div className="flex items-start space-x-4">
                <img
                  className="h-12 w-12 rounded-full"
                  src={consultation.avatar}
                  alt={consultation.doctor}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{consultation.doctor}</h3>
                      <p className="text-sm text-gray-600">{consultation.specialty}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(consultation.status)}
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(consultation.status)}`}>
                        {consultation.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      {getTypeIcon(consultation.type)}
                      <span>{consultation.type}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{consultation.duration}</span>
                    </div>
                    {consultation.startTime && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span>{consultation.startTime}</span>
                      </div>
                    )}
                    {consultation.date && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span>{consultation.date}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-3">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Condition:</span> {consultation.condition}
                    </p>
                    {consultation.notes && (
                      <p className="text-sm text-gray-600 mt-1">
                        <span className="font-medium">Notes:</span> {consultation.notes}
                      </p>
                    )}
                    {consultation.lastMessage && (
                      <p className="text-sm text-gray-600 mt-1">
                        <span className="font-medium">Last message:</span> {consultation.lastMessage}
                        <span className="text-xs text-gray-500 ml-2">{consultation.lastMessageTime}</span>
                      </p>
                    )}
                  </div>

                  {consultation.prescription && (
                    <div className="mt-3 p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-2 text-sm text-green-700">
                        <FileText className="h-4 w-4" />
                        <span>Prescription: {consultation.prescription}</span>
                      </div>
                    </div>
                  )}

                  {consultation.followUp && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center space-x-2 text-sm text-blue-700">
                        <Calendar className="h-4 w-4" />
                        <span>Follow-up: {consultation.followUp}</span>
                      </div>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {consultation.status === 'in_progress' && (
                      <button className="flex items-center space-x-1 px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm">
                        {getTypeIcon(consultation.type)}
                        <span>Continue Consultation</span>
                      </button>
                    )}
                    {consultation.status === 'waiting' && (
                      <button className="flex items-center space-x-1 px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 text-sm">
                        <Clock className="h-4 w-4" />
                        <span>Join When Ready</span>
                      </button>
                    )}
                    {consultation.status === 'scheduled' && (
                      <button className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                        <Calendar className="h-4 w-4" />
                        <span>Join at {consultation.time}</span>
                      </button>
                    )}
                    {consultation.status === 'completed' && (
                      <button className="flex items-center space-x-1 px-3 py-1 border border-primary-300 text-primary-700 rounded-lg hover:bg-primary-50 text-sm">
                        <FileText className="h-4 w-4" />
                        <span>View Prescription</span>
                      </button>
                    )}
                    <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                      <User className="h-4 w-4" />
                      <span>View Doctor</span>
                    </button>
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

export default Consultations;
