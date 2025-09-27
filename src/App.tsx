import React from 'react';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <div className="h-16 w-16 bg-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">N</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">NirogBharat</h1>
          <p className="text-xl text-gray-600">Healthcare Platform</p>
        </div>
        
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md mx-auto">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Demo Login</h2>
          
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">👤 Patient</h3>
              <p className="text-sm text-gray-600">patient@demo.com</p>
              <p className="text-sm text-gray-600">password123</p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">👨‍⚕️ Doctor</h3>
              <p className="text-sm text-gray-600">doctor@demo.com</p>
              <p className="text-sm text-gray-600">password123</p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">⚙️ Admin</h3>
              <p className="text-sm text-gray-600">admin@demo.com</p>
              <p className="text-sm text-gray-600">password123</p>
            </div>
          </div>
          
          <div className="mt-6">
            <button className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors">
              Get Started
            </button>
          </div>
        </div>
        
        <div className="mt-8 text-sm text-gray-500">
          <p>🏥 Comprehensive Healthcare Platform</p>
          <p>📱 Mobile & Web Support</p>
          <p>🌐 Multilingual Interface</p>
        </div>
      </div>
    </div>
  );
}

export default App;