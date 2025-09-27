import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  FileText, 
  Download, 
  Eye, 
  Calendar, 
  User, 
  Clock,
  CheckCircle,
  AlertCircle,
  Printer,
  Share2
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const Prescriptions: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Mock data
  const prescriptions = [
    {
      id: 1,
      prescriptionNumber: 'RX-2024-001',
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      date: '2024-01-15',
      status: 'Active',
      medicines: [
        { name: 'Metformin 500mg', dosage: 'Twice daily', duration: '30 days', quantity: '60 tablets' },
        { name: 'Lisinopril 10mg', dosage: 'Once daily', duration: '30 days', quantity: '30 tablets' },
        { name: 'Atorvastatin 20mg', dosage: 'Once daily', duration: '30 days', quantity: '30 tablets' }
      ],
      notes: 'Take with food. Monitor blood pressure regularly.',
      followUp: '2024-02-15',
      totalAmount: 1250,
      pharmacy: 'MedPlus Pharmacy',
      qrCode: 'RX-2024-001-QR',
    },
    {
      id: 2,
      prescriptionNumber: 'RX-2024-002',
      doctor: 'Dr. Michael Chen',
      specialty: 'General Medicine',
      avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face',
      date: '2024-01-12',
      status: 'Completed',
      medicines: [
        { name: 'Paracetamol 500mg', dosage: 'As needed', duration: '7 days', quantity: '10 tablets' },
        { name: 'Ibuprofen 400mg', dosage: 'Twice daily', duration: '5 days', quantity: '10 tablets' }
      ],
      notes: 'Take as needed for pain relief.',
      followUp: null,
      totalAmount: 150,
      pharmacy: 'Apollo Pharmacy',
      qrCode: 'RX-2024-002-QR',
    },
    {
      id: 3,
      prescriptionNumber: 'RX-2024-003',
      doctor: 'Dr. Emily Davis',
      specialty: 'Dermatology',
      avatar: 'https://images.unsplash.com/photo-1594824388852-7b0a0b0b0b0b?w=150&h=150&fit=crop&crop=face',
      date: '2024-01-10',
      status: 'Expired',
      medicines: [
        { name: 'Clobetasol Cream 0.05%', dosage: 'Apply twice daily', duration: '14 days', quantity: '30g tube' },
        { name: 'Cetirizine 10mg', dosage: 'Once daily', duration: '14 days', quantity: '14 tablets' }
      ],
      notes: 'Apply cream to affected area. Take antihistamine for itching.',
      followUp: '2024-01-24',
      totalAmount: 350,
      pharmacy: 'Wellness Pharmacy',
      qrCode: 'RX-2024-003-QR',
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'Completed':
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
      case 'Expired':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Completed':
        return 'bg-blue-100 text-blue-800';
      case 'Expired':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = prescription.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.prescriptionNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.medicines.some(med => med.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = selectedFilter === 'all' || prescription.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Prescriptions</h1>
          <p className="text-gray-600">View and manage your medical prescriptions</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            <FileText className="h-4 w-4" />
            <span>Request Prescription</span>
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
              placeholder="Search prescriptions by doctor, prescription number, or medicine..."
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
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Expired">Expired</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              <Filter className="h-4 w-4" />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Prescriptions List */}
      <div className="space-y-4">
        {filteredPrescriptions.map((prescription) => (
          <div key={prescription.id} className="card">
            <div className="flex items-start space-x-4">
              <img
                className="h-12 w-12 rounded-full"
                src={prescription.avatar}
                alt={prescription.doctor}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{prescription.doctor}</h3>
                    <p className="text-sm text-gray-600">{prescription.specialty}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(prescription.status)}
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(prescription.status)}`}>
                      {prescription.status}
                    </span>
                  </div>
                </div>

                <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <FileText className="h-4 w-4" />
                    <span>#{prescription.prescriptionNumber}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{prescription.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <User className="h-4 w-4" />
                    <span>{prescription.pharmacy}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>₹{prescription.totalAmount}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Medicines</h4>
                  <div className="space-y-2">
                    {prescription.medicines.map((medicine, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{medicine.name}</p>
                          <p className="text-sm text-gray-600">{medicine.dosage} • {medicine.duration}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">{medicine.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {prescription.notes && (
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Instructions</h4>
                    <p className="text-sm text-gray-600">{prescription.notes}</p>
                  </div>
                )}

                {prescription.followUp && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-2 text-sm text-blue-700">
                      <Calendar className="h-4 w-4" />
                      <span>Follow-up: {prescription.followUp}</span>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  <button className="flex items-center space-x-1 px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm">
                    <Eye className="h-4 w-4" />
                    <span>View Full</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                    <Printer className="h-4 w-4" />
                    <span>Print</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                    <Share2 className="h-4 w-4" />
                    <span>Share</span>
                  </button>
                </div>

                {prescription.qrCode && (
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center">
                        <span className="text-xs">QR</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">QR Code: {prescription.qrCode}</p>
                        <p className="text-xs text-gray-600">Show this to your pharmacist</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPrescriptions.length === 0 && (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No prescriptions found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search criteria or request a new prescription.
          </p>
        </div>
      )}
    </div>
  );
};

export default Prescriptions;
