import React from 'react';
import { 
  Calendar, 
  MessageCircle, 
  FileText, 
  Heart, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Phone,
  Video,
  Stethoscope
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

const PatientDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  // Mock data
  const stats = {
    totalAppointments: 12,
    completedAppointments: 8,
    upcomingAppointments: 3,
    pendingAppointments: 1,
    healthScore: 78,
    activePrescriptions: 2,
    emergencyContacts: 1,
  };

  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      date: '2024-01-15',
      time: '10:00 AM',
      type: 'Video Consultation',
      status: 'confirmed',
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'General Medicine',
      date: '2024-01-18',
      time: '2:30 PM',
      type: 'In-Person',
      status: 'confirmed',
    },
  ];

  const recentPrescriptions = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      date: '2024-01-10',
      medicines: ['Metformin 500mg', 'Lisinopril 10mg'],
      status: 'active',
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      date: '2024-01-05',
      medicines: ['Paracetamol 500mg'],
      status: 'completed',
    },
  ];

  const healthReminders = [
    { id: 1, title: 'Take Metformin', time: '8:00 AM', completed: false },
    { id: 2, title: 'Blood pressure check', time: '6:00 PM', completed: true },
    { id: 3, title: 'Exercise', time: '7:00 PM', completed: false },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              {t('welcome')}, {user?.name} 👋
            </h1>
            <p className="text-primary-100 mt-1">
              Your health is our priority. Stay connected with your healthcare team.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-center">
                <div className="text-3xl font-bold">{stats.healthScore}%</div>
                <div className="text-sm text-primary-100">Health Score</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-primary-100 rounded-lg">
              <Calendar className="h-6 w-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalAppointments}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">{stats.completedAppointments}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Upcoming</p>
              <p className="text-2xl font-bold text-gray-900">{stats.upcomingAppointments}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Prescriptions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activePrescriptions}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all
            </button>
          </div>
          <div className="space-y-3">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <Stethoscope className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{appointment.doctor}</p>
                      <p className="text-sm text-gray-600">{appointment.specialty}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{appointment.date}</p>
                    <p className="text-sm text-gray-600">{appointment.time}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                    {appointment.type}
                  </span>
                  <div className="flex space-x-2">
                    {appointment.type === 'Video Consultation' ? (
                      <button className="p-1 text-primary-600 hover:bg-primary-50 rounded">
                        <Video className="h-4 w-4" />
                      </button>
                    ) : (
                      <button className="p-1 text-primary-600 hover:bg-primary-50 rounded">
                        <Phone className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Prescriptions */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Prescriptions</h3>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all
            </button>
          </div>
          <div className="space-y-3">
            {recentPrescriptions.map((prescription) => (
              <div key={prescription.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{prescription.doctor}</p>
                    <p className="text-sm text-gray-600">{prescription.date}</p>
                  </div>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    prescription.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {prescription.status}
                  </span>
                </div>
                <div className="mt-2">
                  <p className="text-sm text-gray-600">Medicines:</p>
                  <ul className="text-sm text-gray-500 mt-1">
                    {prescription.medicines.map((medicine, index) => (
                      <li key={index}>• {medicine}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Health Reminders */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Today's Health Reminders</h3>
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            Manage
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {healthReminders.map((reminder) => (
            <div key={reminder.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <button
                className={`h-5 w-5 rounded border-2 flex items-center justify-center ${
                  reminder.completed
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-gray-300 hover:border-primary-500'
                }`}
              >
                {reminder.completed && <CheckCircle className="h-3 w-3" />}
              </button>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{reminder.title}</p>
                <p className="text-xs text-gray-600">{reminder.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors">
            <Calendar className="h-8 w-8 text-primary-600 mb-2" />
            <span className="text-sm font-medium text-primary-700">Book Appointment</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
            <MessageCircle className="h-8 w-8 text-green-600 mb-2" />
            <span className="text-sm font-medium text-green-700">Chat with Doctor</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
            <FileText className="h-8 w-8 text-blue-600 mb-2" />
            <span className="text-sm font-medium text-blue-700">View Prescriptions</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
            <AlertCircle className="h-8 w-8 text-red-600 mb-2" />
            <span className="text-sm font-medium text-red-700">Emergency</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
