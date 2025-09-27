import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Layout from './components/Layout/Layout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import PatientDashboard from './pages/patient/Dashboard';
import DoctorDashboard from './pages/doctor/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';
import PatientProfile from './pages/patient/Profile';
import Appointments from './pages/patient/Appointments';
import Consultations from './pages/patient/Consultations';
import Prescriptions from './pages/patient/Prescriptions';
import DoctorAppointments from './pages/doctor/Appointments';
import DoctorPatients from './pages/doctor/Patients';
import DoctorPrescriptions from './pages/doctor/Prescriptions';
import AdminUsers from './pages/admin/Users';
import AdminAnalytics from './pages/admin/Analytics';
import VideoCall from './components/consultation/VideoCall';
import ChatConsultation from './components/consultation/ChatConsultation';
import './index.css';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles: string[] }> = ({ 
  children, 
  allowedRoles 
}) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};

// Public Route Component
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (user) {
    const redirectPath = user.role === 'patient' ? '/patient/dashboard' : 
                        user.role === 'doctor' ? '/doctor/dashboard' : 
                        '/admin/dashboard';
    return <Navigate to={redirectPath} replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } />
              <Route path="/register" element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              } />

              {/* Patient Routes */}
              <Route path="/patient/*" element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <Layout>
                    <Routes>
                      <Route path="/dashboard" element={<PatientDashboard />} />
                      <Route path="/profile" element={<PatientProfile />} />
                      <Route path="/appointments" element={<Appointments />} />
                      <Route path="/consultations" element={<Consultations />} />
                      <Route path="/prescriptions" element={<Prescriptions />} />
                    </Routes>
                  </Layout>
                </ProtectedRoute>
              } />

              {/* Doctor Routes */}
              <Route path="/doctor/*" element={
                <ProtectedRoute allowedRoles={['doctor']}>
                  <Layout>
                    <Routes>
                      <Route path="/dashboard" element={<DoctorDashboard />} />
                      <Route path="/appointments" element={<DoctorAppointments />} />
                      <Route path="/patients" element={<DoctorPatients />} />
                      <Route path="/prescriptions" element={<DoctorPrescriptions />} />
                    </Routes>
                  </Layout>
                </ProtectedRoute>
              } />

              {/* Admin Routes */}
              <Route path="/admin/*" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Layout>
                    <Routes>
                      <Route path="/dashboard" element={<AdminDashboard />} />
                      <Route path="/users" element={<AdminUsers />} />
                      <Route path="/analytics" element={<AdminAnalytics />} />
                    </Routes>
                  </Layout>
                </ProtectedRoute>
              } />

              {/* Consultation Routes */}
              <Route path="/consultation/video/:appointmentId" element={<VideoCall />} />
              <Route path="/consultation/chat/:appointmentId" element={<ChatConsultation />} />

              {/* Default redirect */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/unauthorized" element={
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Unauthorized Access</h1>
                    <p className="text-gray-600">You don't have permission to access this page.</p>
                  </div>
                </div>
              } />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
