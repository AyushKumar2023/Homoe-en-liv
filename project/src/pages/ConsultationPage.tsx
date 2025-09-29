


import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Video, User, Phone, CreditCard } from 'lucide-react';


const ConsultationPage: React.FC = () => {
  const [consultationType, setConsultationType] = useState<'online' | 'clinic'>('online');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    concern: '',
    age: '',
    gender: ''
  });

  const doctors = [
   {
    id: '1',
    name: 'Dr. Vibhu Malhotra',
    specialization: 'Homoeopathic Physician and Consultant',
    qualifications: 'BHMS, M.D (Hom), DNHE, PGDHA PG(Hom.)London',
    experience: '15 years',
    rating: 4.9,
    reviews: 234,
    image: '/Images/dr.vibhu.jpg',
    phone: '+91-8377882733',
    email: 'drvibhumalhotra@gmail.com',
    availability: ['10:00 AM', '2:00 PM', '4:00 PM'],
    onlineFee: 500,
      clinicFee: 300
  },

    {
      id: '2',
      name: 'Dr. Yashika Arora Malhotra',
      specialization: 'Senior Homoeopathic Consultant',
      qualifications: 'BHMS, M.D.(Hom.),DHNE',
      experience: '10 years',
      rating: 4.9,
      reviews: 156,
      image: '/Images/dr.yashika.jpeg',
      phone: '+91-9717478833',
      email: 'dryashikaaroramalhotra@gmail.com',
      availability: ['10:30 AM', '1:00 PM', '5:00 PM'],
      onlineFee: 500,
      clinicFee: 300
    },
    {
      id: '3',
      name: 'Dr. Kanika Malhotra',
      specialization: 'Senior Homoeopathic Consultant & Paediatrician',
      qualifications: 'BHMS, M.D (Hom)',
      experience: '15 years',
      rating: 4.8,
      reviews: 189,
      image: '/Images/dr.kanika.jpg',
      phone: '+91-9818478822',
      email: 'dr.kanikam09@gmail.com',
      availability: ['9:00 AM', '11:00 AM', '3:00 PM'],
      onlineFee: 500,
      clinicFee: 300
    },
  ];

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM'
  ];

  const getDoctorPrice = (doctorId: string) => {
    const doctor = doctors.find(d => d.id === doctorId);
    return doctor ? (consultationType === 'online' ? doctor.onlineFee : doctor.clinicFee) : 0;
  };

  const isFormValid = () => {
    return (
      selectedDoctor &&
      selectedDate &&
      selectedTime &&
      formData.name.trim() &&
      formData.email.trim() &&
      formData.phone.trim() &&
      formData.age.trim() &&
      formData.gender &&
      formData.concern.trim()
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isFormValid()) {
      alert('Please fill in all required fields');
      return;
    }

    const bookingData = {
      type: consultationType,
      doctor: doctors.find(d => d.id === selectedDoctor)?.name,
      date: selectedDate,
      time: selectedTime,
      fee: getDoctorPrice(selectedDoctor),
      patientInfo: formData
    };

    console.log('Booking consultation:', bookingData);
    
    // Here you would typically send the data to your backend
    alert(`Booking confirmed for ${bookingData.doctor} on ${new Date(selectedDate).toLocaleDateString()} at ${selectedTime}. You will receive confirmation via email and SMS.`);
    
    // Reset form after successful booking
    setSelectedDoctor('');
    setSelectedDate('');
    setSelectedTime('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      concern: '',
      age: '',
      gender: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Matching Contact Page Size */}
      <section
        className="relative h-[220px] md:h-[300px] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1655892813573-a63fb0e084e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-opacity-40"></div>
        <div className="relative z-10 text-white px-4 drop-shadow-lg">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Book a Consultation</h1>
          <p className="text-sm md:text-base">
            Connect with our certified homeopathic doctors for personalized care
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Consultation Type */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4" style={{ color: '#8B1538' }}>Choose Consultation Type</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className={`relative flex items-center space-x-4 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    consultationType === 'online' 
                      ? 'bg-pink-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  style={{
                    borderColor: consultationType === 'online' ? '#8B1538' : undefined
                  }}>
                    <input
                      type="radio"
                      name="consultationType"
                      value="online"
                      checked={consultationType === 'online'}
                      onChange={(e) => setConsultationType(e.target.value as 'online' | 'clinic')}
                      className="sr-only"
                    />
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white hover:scale-105 transition-transform"
                      style={{ backgroundColor: '#d4a5b0' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#8B1538';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#d4a5b0';
                      }}
                    >
                      <Video className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Online Consultation</h4>
                      <p className="text-sm text-gray-600">Video call from comfort of your home</p>
                    </div>
                  </label>

                  <label className={`relative flex items-center space-x-4 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    consultationType === 'clinic' 
                      ? 'bg-pink-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  style={{
                    borderColor: consultationType === 'clinic' ? '#8B1538' : undefined
                  }}>
                    <input
                      type="radio"
                      name="consultationType"
                      value="clinic"
                      checked={consultationType === 'clinic'}
                      onChange={(e) => setConsultationType(e.target.value as 'online' | 'clinic')}
                      className="sr-only"
                    />
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white hover:scale-105 transition-transform"
                      style={{ backgroundColor: '#d4a5b0' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#8B1538';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#d4a5b0';
                      }}
                    >
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">In-Clinic Visit</h4>
                      <p className="text-sm text-gray-600">Visit our clinic for in-person consultation</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Doctor Selection */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4" style={{ color: '#8B1538' }}>Select Doctor</h3>
                <div className="space-y-4">
                  {doctors.map((doctor) => (
                    <label
                      key={doctor.id}
                      className={`flex items-start space-x-4 p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        selectedDoctor === doctor.id
                          ? 'bg-pink-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      style={{
                        borderColor: selectedDoctor === doctor.id ? '#8B1538' : undefined
                      }}
                    >
                      <input
                        type="radio"
                        name="doctor"
                        value={doctor.id}
                        checked={selectedDoctor === doctor.id}
                        onChange={(e) => setSelectedDoctor(e.target.value)}
                        className="sr-only"
                      />
                      
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-20 h-20 object-cover rounded-full border-2 border-gray-100"
                        style={{ objectPosition: 'center top' }}
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-gray-900">{doctor.name}</h4>
                            <p className="text-sm" style={{ color: '#8B1538' }}>{doctor.specialization}</p>
                            <p className="text-sm text-gray-600">{doctor.qualifications}</p>
                            <p className="text-sm text-gray-600">{doctor.experience} experience</p>
                            
                            {/* Contact Information */}
                            <div className="mt-2 space-y-1">
                              <div className="flex items-center space-x-2">
                                <Phone className="w-3 h-3 text-gray-500" />
                                <span className="text-xs text-gray-600">{doctor.phone}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs text-gray-500">✉</span>
                                <span className="text-xs text-gray-600">{doctor.email}</span>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-2 mt-2">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <span key={i} className={`text-xs ${
                                    i < Math.floor(doctor.rating) ? 'text-yellow-400' : 'text-gray-300'
                                  }`}>★</span>
                                ))}
                              </div>
                              <span className="text-sm text-gray-600">
                                {doctor.rating} ({doctor.reviews} reviews)
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">
                              ₹{consultationType === 'online' ? doctor.onlineFee : doctor.clinicFee}
                            </p>
                            <p className="text-sm text-gray-600">
                              {consultationType === 'online' ? 'Online' : 'In-Clinic'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Date & Time Selection */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4" style={{ color: '#8B1538' }}>Select Date & Time</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-2 transition-colors"
                        onFocus={(e) => e.target.style.borderColor = '#8B1538'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                        required
                      />
                      <Calendar className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Time Slot *
                    </label>
                    <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`p-2 text-sm rounded-lg border transition-colors ${
                            selectedTime === time
                              ? 'bg-pink-50 text-gray-700'
                              : 'border-gray-200 hover:border-gray-300 text-gray-700'
                          }`}
                          style={{
                            borderColor: selectedTime === time ? '#8B1538' : undefined
                          }}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Patient Information */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4" style={{ color: '#8B1538' }}>Patient Information</h3>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-2 transition-colors"
                          placeholder="Enter full name"
                          onFocus={(e) => e.target.style.borderColor = '#8B1538'}
                          onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                          required
                        />
                        <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-2 transition-colors"
                          placeholder="Enter phone number"
                          onFocus={(e) => e.target.style.borderColor = '#8B1538'}
                          onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                          required
                        />
                        <Phone className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-2 transition-colors"
                      placeholder="Enter email address"
                      onFocus={(e) => e.target.style.borderColor = '#8B1538'}
                      onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Age *
                      </label>
                      <input
                        type="number"
                        value={formData.age}
                        onChange={(e) => setFormData({...formData, age: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-2 transition-colors"
                        placeholder="Enter age"
                        onFocus={(e) => e.target.style.borderColor = '#8B1538'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gender *
                      </label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({...formData, gender: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-2 transition-colors"
                        onFocus={(e) => e.target.style.borderColor = '#8B1538'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                        required
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Health Concern / Symptoms *
                    </label>
                    <textarea
                      value={formData.concern}
                      onChange={(e) => setFormData({...formData, concern: e.target.value})}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-2 transition-colors resize-none"
                      placeholder="Describe your health concerns or symptoms in detail..."
                      onFocus={(e) => e.target.style.borderColor = '#8B1538'}
                      onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-8">
                <h3 className="text-lg font-semibold mb-6" style={{ color: '#8B1538' }}>Booking Summary</h3>
                
                {selectedDoctor && (
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <img
                        src={doctors.find(d => d.id === selectedDoctor)?.image}
                        alt=""
                        className="w-12 h-12 object-cover rounded-full"
                        style={{ objectPosition: 'center top' }}
                      />
                      <div>
                        <p className="font-medium text-gray-900">
                          {doctors.find(d => d.id === selectedDoctor)?.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          {doctors.find(d => d.id === selectedDoctor)?.specialization}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: '#8B1538' }}
                        />
                        <span className="capitalize">{consultationType} Consultation</span>
                      </div>

                      {selectedDate && (
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-3 h-3 text-gray-400" />
                          <span>{new Date(selectedDate).toLocaleDateString()}</span>
                        </div>
                      )}

                      {selectedTime && (
                        <div className="flex items-center space-x-2">
                          <Clock className="w-3 h-3 text-gray-400" />
                          <span>{selectedTime}</span>
                        </div>
                      )}
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between text-lg font-bold">
                        <span>Total Fee</span>
                        <span style={{ color: '#8B1538' }}>₹{getDoctorPrice(selectedDoctor)}</span>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!isFormValid()}
                  className="w-full text-white py-4 rounded-lg font-semibold hover:shadow-lg disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
                  style={{ backgroundColor: isFormValid() ? '#8B1538' : '#9ca3af' }}
                  onMouseEnter={(e) => isFormValid() && (e.currentTarget.style.backgroundColor = '#a91d47')}
                  onMouseLeave={(e) => isFormValid() && (e.currentTarget.style.backgroundColor = '#8B1538')}
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Book & Pay</span>
                </button>

                <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: '#f0f9ff' }}>
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: '#8B1538' }}
                    />
                    <p className="text-sm font-medium" style={{ color: '#8B1538' }}>Instant Confirmation</p>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">
                    You'll receive booking confirmation via SMS & email
                  </p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ConsultationPage;