import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
];

export interface Translations {
  // Common
  welcome: string;
  login: string;
  register: string;
  logout: string;
  dashboard: string;
  profile: string;
  settings: string;
  save: string;
  cancel: string;
  edit: string;
  delete: string;
  view: string;
  search: string;
  filter: string;
  loading: string;
  error: string;
  success: string;
  
  // Navigation
  home: string;
  appointments: string;
  consultations: string;
  prescriptions: string;
  patients: string;
  doctors: string;
  analytics: string;
  notifications: string;
  
  // Patient specific
  healthProfile: string;
  medicalHistory: string;
  allergies: string;
  emergencyContact: string;
  bookAppointment: string;
  upcomingAppointments: string;
  pastAppointments: string;
  videoConsultation: string;
  chatConsultation: string;
  voiceCall: string;
  prescriptionHistory: string;
  medicineReminders: string;
  emergencySupport: string;
  
  // Doctor specific
  doctorDashboard: string;
  patientRecords: string;
  ePrescription: string;
  followUp: string;
  availability: string;
  consultationHistory: string;
  patientNotes: string;
  
  // Admin specific
  userManagement: string;
  doctorVerification: string;
  systemAnalytics: string;
  notificationSettings: string;
  paymentReports: string;
  securitySettings: string;
  users: string;
  adminUsers: string;
  
  // Forms
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  age: string;
  gender: string;
  bloodGroup: string;
  specialization: string;
  licenseNumber: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  
  // Status
  online: string;
  busy: string;
  offline: string;
  available: string;
  unavailable: string;
  completed: string;
  pending: string;
  cancelled: string;
  confirmed: string;
  
  // Time
  today: string;
  tomorrow: string;
  yesterday: string;
  thisWeek: string;
  thisMonth: string;
  morning: string;
  afternoon: string;
  evening: string;
  night: string;
}

const translations: Record<string, Translations> = {
  en: {
    welcome: 'Welcome',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    dashboard: 'Dashboard',
    profile: 'Profile',
    settings: 'Settings',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    view: 'View',
    search: 'Search',
    filter: 'Filter',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    home: 'Home',
    appointments: 'Appointments',
    consultations: 'Consultations',
    prescriptions: 'Prescriptions',
    patients: 'Patients',
    doctors: 'Doctors',
    analytics: 'Analytics',
    notifications: 'Notifications',
    healthProfile: 'Health Profile',
    medicalHistory: 'Medical History',
    allergies: 'Allergies',
    emergencyContact: 'Emergency Contact',
    bookAppointment: 'Book Appointment',
    upcomingAppointments: 'Upcoming Appointments',
    pastAppointments: 'Past Appointments',
    videoConsultation: 'Video Consultation',
    chatConsultation: 'Chat Consultation',
    voiceCall: 'Voice Call',
    prescriptionHistory: 'Prescription History',
    medicineReminders: 'Medicine Reminders',
    emergencySupport: 'Emergency Support',
    doctorDashboard: 'Doctor Dashboard',
    patientRecords: 'Patient Records',
    ePrescription: 'E-Prescription',
    followUp: 'Follow-up',
    availability: 'Availability',
    consultationHistory: 'Consultation History',
    patientNotes: 'Patient Notes',
    userManagement: 'User Management',
    doctorVerification: 'Doctor Verification',
    systemAnalytics: 'System Analytics',
    notificationSettings: 'Notification Settings',
    paymentReports: 'Payment Reports',
    securitySettings: 'Security Settings',
    users: 'Users',
    adminUsers: 'Admin Users',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    age: 'Age',
    gender: 'Gender',
    bloodGroup: 'Blood Group',
    specialization: 'Specialization',
    licenseNumber: 'License Number',
    address: 'Address',
    city: 'City',
    state: 'State',
    pincode: 'Pincode',
    online: 'Online',
    busy: 'Busy',
    offline: 'Offline',
    available: 'Available',
    unavailable: 'Unavailable',
    completed: 'Completed',
    pending: 'Pending',
    cancelled: 'Cancelled',
    confirmed: 'Confirmed',
    today: 'Today',
    tomorrow: 'Tomorrow',
    yesterday: 'Yesterday',
    thisWeek: 'This Week',
    thisMonth: 'This Month',
    morning: 'Morning',
    afternoon: 'Afternoon',
    evening: 'Evening',
    night: 'Night',
  },
  hi: {
    welcome: 'स्वागत',
    login: 'लॉगिन',
    register: 'रजिस्टर',
    logout: 'लॉगआउट',
    dashboard: 'डैशबोर्ड',
    profile: 'प्रोफाइल',
    settings: 'सेटिंग्स',
    save: 'सेव',
    cancel: 'कैंसिल',
    edit: 'एडिट',
    delete: 'डिलीट',
    view: 'व्यू',
    search: 'खोजें',
    filter: 'फिल्टर',
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफल',
    home: 'होम',
    appointments: 'अपॉइंटमेंट्स',
    consultations: 'परामर्श',
    prescriptions: 'प्रिस्क्रिप्शन',
    patients: 'मरीज',
    doctors: 'डॉक्टर',
    analytics: 'विश्लेषण',
    notifications: 'सूचनाएं',
    healthProfile: 'स्वास्थ्य प्रोफाइल',
    medicalHistory: 'चिकित्सा इतिहास',
    allergies: 'एलर्जी',
    emergencyContact: 'आपातकालीन संपर्क',
    bookAppointment: 'अपॉइंटमेंट बुक करें',
    upcomingAppointments: 'आगामी अपॉइंटमेंट्स',
    pastAppointments: 'पिछले अपॉइंटमेंट्स',
    videoConsultation: 'वीडियो परामर्श',
    chatConsultation: 'चैट परामर्श',
    voiceCall: 'वॉइस कॉल',
    prescriptionHistory: 'प्रिस्क्रिप्शन इतिहास',
    medicineReminders: 'दवा रिमाइंडर',
    emergencySupport: 'आपातकालीन सहायता',
    doctorDashboard: 'डॉक्टर डैशबोर्ड',
    patientRecords: 'मरीज रिकॉर्ड्स',
    ePrescription: 'ई-प्रिस्क्रिप्शन',
    followUp: 'फॉलो-अप',
    availability: 'उपलब्धता',
    consultationHistory: 'परामर्श इतिहास',
    patientNotes: 'मरीज नोट्स',
    userManagement: 'यूजर मैनेजमेंट',
    doctorVerification: 'डॉक्टर सत्यापन',
    systemAnalytics: 'सिस्टम विश्लेषण',
    notificationSettings: 'सूचना सेटिंग्स',
    paymentReports: 'पेमेंट रिपोर्ट्स',
    securitySettings: 'सुरक्षा सेटिंग्स',
    users: 'यूजर्स',
    adminUsers: 'एडमिन यूजर्स',
    name: 'नाम',
    email: 'ईमेल',
    phone: 'फोन',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड कन्फर्म करें',
    age: 'उम्र',
    gender: 'लिंग',
    bloodGroup: 'ब्लड ग्रुप',
    specialization: 'विशेषज्ञता',
    licenseNumber: 'लाइसेंस नंबर',
    address: 'पता',
    city: 'शहर',
    state: 'राज्य',
    pincode: 'पिनकोड',
    online: 'ऑनलाइन',
    busy: 'व्यस्त',
    offline: 'ऑफलाइन',
    available: 'उपलब्ध',
    unavailable: 'अनुपलब्ध',
    completed: 'पूर्ण',
    pending: 'लंबित',
    cancelled: 'रद्द',
    confirmed: 'पुष्टि',
    today: 'आज',
    tomorrow: 'कल',
    yesterday: 'कल',
    thisWeek: 'इस सप्ताह',
    thisMonth: 'इस महीने',
    morning: 'सुबह',
    afternoon: 'दोपहर',
    evening: 'शाम',
    night: 'रात',
  },
};

interface LanguageContextType {
  currentLanguage: string;
  setLanguage: (language: string) => void;
  t: (key: keyof Translations) => string;
  availableLanguages: Language[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<string>('en');

  const setLanguage = (language: string) => {
    setCurrentLanguage(language);
    localStorage.setItem('language', language);
  };

  const t = (key: keyof Translations): string => {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
  };

  const value = {
    currentLanguage,
    setLanguage,
    t,
    availableLanguages: languages,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
