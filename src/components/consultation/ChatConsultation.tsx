import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Send, 
  Paperclip, 
  Smile, 
  Phone, 
  Video, 
  FileText, 
  Image, 
  Download,
  MoreVertical,
  User,
  Clock,
  CheckCircle,
  CheckCircle2
} from 'lucide-react';

const ChatConsultation: React.FC = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'doctor',
      name: 'Dr. Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      message: 'Hello John, I hope you\'re feeling better today. How are your symptoms?',
      timestamp: '10:00 AM',
      status: 'delivered',
      type: 'text'
    },
    {
      id: 2,
      sender: 'patient',
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      message: 'Hello doctor, I\'m feeling much better. The chest pain has reduced significantly.',
      timestamp: '10:02 AM',
      status: 'read',
      type: 'text'
    },
    {
      id: 3,
      sender: 'doctor',
      name: 'Dr. Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      message: 'That\'s great to hear! Are you taking your medications as prescribed?',
      timestamp: '10:03 AM',
      status: 'delivered',
      type: 'text'
    },
    {
      id: 4,
      sender: 'patient',
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      message: 'Yes, I\'m taking them regularly. Should I continue with the same dosage?',
      timestamp: '10:05 AM',
      status: 'read',
      type: 'text'
    },
    {
      id: 5,
      sender: 'doctor',
      name: 'Dr. Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      message: 'Yes, continue with the same dosage for another week. I\'ll send you a prescription for the next month.',
      timestamp: '10:07 AM',
      status: 'delivered',
      type: 'text'
    },
    {
      id: 6,
      sender: 'doctor',
      name: 'Dr. Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      message: 'Prescription #RX-2024-001',
      timestamp: '10:08 AM',
      status: 'delivered',
      type: 'prescription',
      attachment: {
        name: 'Prescription_RX-2024-001.pdf',
        size: '245 KB',
        type: 'pdf'
      }
    }
  ]);
  
  const [isTyping, setIsTyping] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock data
  const appointment = {
    id: appointmentId,
    patient: 'John Doe',
    doctor: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    time: '10:00 AM',
    duration: '30 minutes',
    status: 'in_progress'
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: 'patient',
        name: 'John Doe',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        message: message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'sent',
        type: 'text'
      };
      
      setMessages([...messages, newMessage]);
      setMessage('');
      
      // Simulate doctor typing
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const doctorResponse = {
          id: messages.length + 2,
          sender: 'doctor',
          name: 'Dr. Sarah Johnson',
          avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
          message: 'Thank you for the update. I\'ll review your case and get back to you shortly.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'delivered',
          type: 'text'
        };
        setMessages(prev => [...prev, doctorResponse]);
      }, 2000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <CheckCircle className="h-4 w-4 text-gray-400" />;
      case 'delivered':
        return <CheckCircle2 className="h-4 w-4 text-gray-400" />;
      case 'read':
        return <CheckCircle2 className="h-4 w-4 text-blue-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const handleFileUpload = (type: string) => {
    // Simulate file upload
    const newMessage = {
      id: messages.length + 1,
      sender: 'patient',
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      message: `Uploaded ${type}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      type: 'file',
      attachment: {
        name: `document.${type}`,
        size: '1.2 MB',
        type: type
      }
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              className="h-10 w-10 rounded-full"
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face"
              alt={appointment.doctor}
            />
            <div>
              <h1 className="text-lg font-semibold text-gray-900">{appointment.doctor}</h1>
              <p className="text-sm text-gray-600">{appointment.specialty}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
              <Phone className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
              <Video className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
              <MoreVertical className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'patient' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex space-x-2 max-w-xs lg:max-w-md ${msg.sender === 'patient' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <img
                className="h-8 w-8 rounded-full flex-shrink-0"
                src={msg.avatar}
                alt={msg.name}
              />
              <div className={`flex flex-col ${msg.sender === 'patient' ? 'items-end' : 'items-start'}`}>
                <div className={`px-4 py-2 rounded-lg ${
                  msg.sender === 'patient' 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-white border border-gray-200'
                }`}>
                  {msg.type === 'text' ? (
                    <p className="text-sm">{msg.message}</p>
                  ) : msg.type === 'prescription' ? (
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4" />
                      <span className="text-sm">{msg.message}</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Image className="h-4 w-4" />
                      <span className="text-sm">{msg.message}</span>
                    </div>
                  )}
                  
                  {msg.attachment && (
                    <div className="mt-2 p-2 bg-gray-100 rounded border">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <div>
                            <p className="text-xs font-medium">{msg.attachment.name}</p>
                            <p className="text-xs text-gray-500">{msg.attachment.size}</p>
                          </div>
                        </div>
                        <button className="p-1 text-gray-500 hover:text-gray-700">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                <div className={`flex items-center space-x-1 mt-1 ${msg.sender === 'patient' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <span className="text-xs text-gray-500">{msg.timestamp}</span>
                  {msg.sender === 'patient' && getStatusIcon(msg.status)}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex space-x-2">
              <img
                className="h-8 w-8 rounded-full"
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face"
                alt="Dr. Sarah Johnson"
              />
              <div className="bg-white border border-gray-200 rounded-lg px-4 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleFileUpload('pdf')}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <Paperclip className="h-5 w-5" />
          </button>
          <button
            onClick={() => handleFileUpload('jpg')}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <Image className="h-5 w-5" />
          </button>
          <button
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <Smile className="h-5 w-5" />
          </button>
          
          <div className="flex-1 relative">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              rows={1}
            />
          </div>
          
          <button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Emoji Picker */}
      {showEmojiPicker && (
        <div className="absolute bottom-16 left-4 bg-white border border-gray-200 rounded-lg shadow-lg p-2">
          <div className="grid grid-cols-8 gap-1">
            {['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰'].map((emoji) => (
              <button
                key={emoji}
                onClick={() => {
                  setMessage(message + emoji);
                  setShowEmojiPicker(false);
                }}
                className="p-2 hover:bg-gray-100 rounded"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatConsultation;
