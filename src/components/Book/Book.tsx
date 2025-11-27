import React, { useState, useEffect } from 'react';

interface BookingData {
  fullName: string;
  email: string;
  phone: string;
 address: string;
  checkin: string;
  checkout: string;
  adults: number;
  children: number;
  rooms: number;
  roomType: string;
  amenities: string[];
  specialRequests: string;
}

interface AmenityCardProps {
  icon: string;
  name: string;
  amenityKey: string;
  isSelected: boolean;
  onToggle: (amenity: string) => void;
}

const AmenityCard: React.FC<AmenityCardProps> = ({ icon, name, amenityKey, isSelected, onToggle }) => (
  <div
    className={`bg-white/10 border-2 ${
      isSelected ? 'border-teal-400 bg-teal-400/20' : 'border-white/20'
    } rounded-xl p-4 text-center transition-all duration-300 cursor-pointer hover:bg-white/20 hover:-translate-y-1`}
    onClick={() => onToggle(amenityKey)}
  >
    <div className="text-3xl mb-2">{icon}</div>
    <div className="text-white text-sm">{name}</div>
  </div>
);

const Book: React.FC = () => {
  const [bookingData, setBookingData] = useState<BookingData>({
    fullName: '',
    email: '',
    phone: '',
   address: '',
    checkin: '',
    checkout: '',
    adults: 2,
    children: 0,
    rooms: 1,
    roomType: '',
    amenities: [],
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [minCheckoutDate, setMinCheckoutDate] = useState('');

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (bookingData.checkin) {
      const checkinDate = new Date(bookingData.checkin);
      checkinDate.setDate(checkinDate.getDate() + 1);
      setMinCheckoutDate(checkinDate.toISOString().split('T')[0]);
    }
  }, [bookingData.checkin]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: name === 'adults' || name === 'children' || name === 'rooms' ? parseInt(value) : value
    }));
  };

  const toggleAmenity = (amenity: string) => {
    setBookingData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const clearForm = () => {
    setBookingData({
      fullName: '',
      email: '',
      phone: '',
     address: '',
      checkin: '',
      checkout: '',
      adults: 2,
      children: 0,
      rooms: 1,
      roomType: '',
      amenities: [],
      specialRequests: ''
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    alert('🎉 Booking request submitted successfully! We will contact you within 24 hours to confirm your reservation.');
    setIsSubmitting(false);
  };

  const amenities = [
    { key: 'spa', icon: '🧘‍♀️', name: 'Spa Access' },
    { key: 'dining', icon: '🍽️', name: 'Fine Dining' },
    { key: 'pool', icon: '🏊‍♂️', name: 'Private Pool' },
    { key: 'gym', icon: '💪', name: 'Fitness Center' }
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Hero Section */}
      <div className="flex-1 relative bg-[url('https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2049&q=80')] min-h-screen lg:min-h-full flex items-center justify-center overflow-hidden">
        <div className="relative z-10 text-center text-white p-8 max-w-2xl">
          <h1 className="text-6xl lg:text-7xl font-light mb-6 tracking-wide drop-shadow-lg animate-fade-in text-border">
            Escape to Paradise
          </h1>
          <p className="text-xl lg:text-2xl opacity-90 leading-relaxed animate-fade-in-delay text-border">
            Experience luxury redefined in our exclusive resort where every moment becomes a cherished memory. 
            Immerse yourself in breathtaking views and unparalleled comfort.
          </p>
        </div>
      </div>

      {/* Booking Section */}
      <div className="flex-1 bg-gradient-to-br from-slate-800 via-slate-900 to-blue-900 p-6 lg:p-12 flex items-center justify-center relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-white/5 to-transparent animate-pulse"></div>
        </div>

        <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl relative z-10">
          <h2 className="text-4xl font-light text-white mb-4 tracking-wide">Reserve Your Stay</h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Begin your journey to an unforgettable experience. Let us craft the perfect getaway tailored just for you.
          </p>

          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-white font-medium mb-2 text-sm uppercase tracking-wide">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={bookingData.fullName}
                onChange={handleInputChange}
                className="w-full p-4 bg-white/10 border-2 border-white/20 rounded-xl text-white placeholder-white/60 focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none focus:-translate-y-1"
                placeholder="Enter your full name"
                required
              />
            </div>
            <div>
              <label className="block text-white font-medium mb-2 text-sm uppercase tracking-wide">Email Address</label>
              <input
                type="email"
                name="email"
                value={bookingData.email}
                onChange={handleInputChange}
                className="w-full p-4 bg-white/10 border-2 border-white/20 rounded-xl text-white placeholder-white/60 focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none focus:-translate-y-1"
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-white font-medium mb-2 text-sm uppercase tracking-wide">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={bookingData.phone}
                onChange={handleInputChange}
                className="w-full p-4 bg-white/10 border-2 border-white/20 rounded-xl text-white placeholder-white/60 focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none focus:-translate-y-1"
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div>
              <label className="block text-white font-medium mb-2 text-sm uppercase tracking-wide">Address</label>
              <input
                type="text"
                name="address"
                value={bookingData.address}
                onChange={handleInputChange}
                className="w-full p-4 bg-white/10 border-2 border-white/20 rounded-xl text-white placeholder-white/60 focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none focus:-translate-y-1"
                placeholder="address"
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-white font-medium mb-2 text-sm uppercase tracking-wide">Check-in Date</label>
              <input
                type="date"
                name="checkin"
                value={bookingData.checkin}
                onChange={handleInputChange}
                min={today}
                className="w-full p-4 bg-white/10 border-2 border-white/20 rounded-xl text-white focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none focus:-translate-y-1"
                required
              />
            </div>
            <div>
              <label className="block text-white font-medium mb-2 text-sm uppercase tracking-wide">Check-out Date</label>
              <input
                type="date"
                name="checkout"
                value={bookingData.checkout}
                onChange={handleInputChange}
                min={minCheckoutDate || today}
                className="w-full p-4 bg-white/10 border-2 border-white/20 rounded-xl text-white focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none focus:-translate-y-1"
                required
              />
            </div>
          </div>

          {/* Guests */}
          <div className="mb-6">
            <label className="block text-white font-medium mb-4 text-sm uppercase tracking-wide">Guests</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-white/80 text-sm mb-2">Adults</label>
                <input
                  type="number"
                  name="adults"
                  value={bookingData.adults}
                  onChange={handleInputChange}
                  min="1"
                  max="10"
                  className="w-full p-3 bg-white/10 border-2 border-white/20 rounded-xl text-white text-center focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white/80 text-sm mb-2">Children</label>
                <input
                  type="number"
                  name="children"
                  value={bookingData.children}
                  onChange={handleInputChange}
                  min="0"
                  max="10"
                  className="w-full p-3 bg-white/10 border-2 border-white/20 rounded-xl text-white text-center focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white/80 text-sm mb-2">Rooms</label>
                <input
                  type="number"
                  name="rooms"
                  value={bookingData.rooms}
                  onChange={handleInputChange}
                  min="1"
                  max="5"
                  className="w-full p-3 bg-white/10 border-2 border-white/20 rounded-xl text-white text-center focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Room Type */}
          <div className="mb-6">
            <label className="block text-white font-medium mb-2 text-sm uppercase tracking-wide">Room Type</label>
            <select
              name="roomType"
              value={bookingData.roomType}
              onChange={handleInputChange}
              className="w-full p-4 bg-white/10 border-2 border-white/20 rounded-xl text-white focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none focus:-translate-y-1"
              required
            >
              <option value="" className="text-gray-800">Select room type</option>
              <option value="ocean-view" className="text-gray-800">Ocean View Suite</option>
              <option value="garden-villa" className="text-gray-800">Garden Villa</option>
              <option value="presidential" className="text-gray-800">Presidential Suite</option>
              <option value="family-suite" className="text-gray-800">Family Suite</option>
             
            </select>
          </div>

          {/* Amenities */}
          <div className="mb-6">
            <label className="block text-white font-medium mb-4 text-sm uppercase tracking-wide">Preferred Amenities</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {amenities.map((amenity) => (
                <AmenityCard
                  key={amenity.key}
                  icon={amenity.icon}
                  name={amenity.name}
                  amenityKey={amenity.key}
                  isSelected={bookingData.amenities.includes(amenity.key)}
                  onToggle={toggleAmenity}
                />
              ))}
            </div>
          </div>

          {/* Special Requests */}
          <div className="mb-8">
            <label className="block text-white font-medium mb-2 text-sm uppercase tracking-wide">Special Requests</label>
            <textarea
              name="specialRequests"
              value={bookingData.specialRequests}
              onChange={handleInputChange}
              rows={4}
              className="w-full p-4 bg-white/10 border-2 border-white/20 rounded-xl text-white placeholder-white/60 focus:border-teal-400 focus:bg-white/15 transition-all duration-300 focus:outline-none resize-none"
              placeholder="Let us know about any special occasions, dietary requirements, or preferences to make your stay extraordinary..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4">
            <button
              type="button"
              onClick={clearForm}
              className="flex-1 bg-transparent border-2 border-white/30 text-white py-4 px-6 rounded-full font-medium uppercase tracking-wide transition-all duration-300 hover:bg-sky-700 hover:border-white"
            >
              Clear Form
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-sky-500 to-blue-500 text-white py-4 px-6 rounded-full font-bold uppercase tracking-wide transition-all duration-300 hover:from-sky-600 hover:to-blue-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/30 relative overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <span className="relative z-10">
                {isSubmitting ? 'Processing...' : 'Book Now'}
              </span>
              <span className="absolute right-6 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.5s both;
        }
      `}</style>
    </div>
  );
};

export default Book;