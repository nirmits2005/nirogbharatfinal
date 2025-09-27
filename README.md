# NirogBharat - Comprehensive Healthcare Platform

A modern, multilingual healthcare platform designed to connect patients, doctors, and administrators with advanced features for telemedicine, appointment management, and healthcare delivery.

## 🏥 Features

### Patient Features
- **Secure Registration & Login** - Mobile and web support
- **Health Profile Management** - Personal info, medical history, allergies
- **Appointment Booking** - Schedule, reschedule, and cancel appointments
- **Video Consultations** - Low-bandwidth optimized WebRTC calls
- **Text Chat Consultations** - Real-time messaging with doctors
- **Digital Prescriptions** - Receive and manage prescriptions digitally
- **Payment Integration** - UPI, wallet, card, and cash-on-delivery
- **Health Reminders** - SMS and app notifications
- **Emergency Support** - SOS button for immediate assistance

### Doctor Features
- **Doctor Dashboard** - View appointments and patient details
- **Medical Records Access** - Complete patient history
- **E-Prescription Generator** - Digital prescription management
- **Follow-up Management** - Schedule next visits
- **Availability Management** - Set available slots
- **Analytics Dashboard** - Track consultations and outcomes

### Admin Features
- **User Management** - Onboard and verify doctors and patients
- **Analytics Dashboard** - Comprehensive usage reports
- **SMS/Notification Management** - Configure auto-reminders
- **Payment Reports** - Monitor transactions
- **Security & Compliance** - HIPAA/GDPR compliance features

### Technical Features
- **Offline Data Storage** - Sync for weak/no internet
- **Multilingual Interface** - Support for local languages
- **Responsive Design** - Mobile-first approach
- **Real-time Communication** - WebSocket/MQTT integration
- **Government Integration** - Ayushman Bharat and state health programs

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nirogbharatfinal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Demo Credentials

**Patient Login:**
- Email: `patient@demo.com`
- Password: `password123`

**Doctor Login:**
- Email: `doctor@demo.com`
- Password: `password123`

**Admin Login:**
- Email: `admin@demo.com`
- Password: `password123`

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS
- **Routing:** React Router DOM
- **Icons:** Lucide React
- **State Management:** React Context API
- **Styling:** Tailwind CSS with custom components
- **Real-time:** WebSocket, MQTT
- **Video Calls:** WebRTC
- **Internationalization:** React i18next

## 📱 Mobile Support

The platform is fully responsive and optimized for mobile devices with:
- Touch-friendly interfaces
- Mobile-optimized video calls
- Offline data synchronization
- Push notifications
- Progressive Web App (PWA) capabilities

## 🌐 Multilingual Support

Currently supports:
- English
- Hindi (हिन्दी)
- Bengali (বাংলা)
- Telugu (తెలుగు)
- Marathi (मराठी)
- Tamil (தமிழ்)
- Gujarati (ગુજરાતી)
- Kannada (ಕನ್ನಡ)
- Malayalam (മലയാളം)
- Punjabi (ਪੰਜਾਬੀ)

## 🔒 Security Features

- Role-based access control
- Secure authentication
- Data encryption
- HIPAA/GDPR compliance
- Secure file uploads
- Session management

## 📊 Analytics & Reporting

- User engagement metrics
- Consultation statistics
- Revenue tracking
- Regional health trends
- Doctor performance analytics
- System health monitoring

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
Create a `.env` file in the root directory:
```
REACT_APP_API_URL=your_api_url
REACT_APP_WEBSOCKET_URL=your_websocket_url
REACT_APP_VIDEO_CALL_URL=your_video_call_url
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Email: support@nirogbharat.com
- Documentation: [docs.nirogbharat.com](https://docs.nirogbharat.com)
- Issues: [GitHub Issues](https://github.com/nirogbharat/issues)

## 🎯 Roadmap

- [ ] AI-powered symptom checker
- [ ] Integration with wearable devices
- [ ] Advanced analytics dashboard
- [ ] Telemedicine for rural areas
- [ ] Blockchain-based health records
- [ ] Voice-to-text consultation notes
- [ ] Integration with government health schemes

---

**NirogBharat** - Transforming healthcare delivery across India 🇮🇳
