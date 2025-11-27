import React from 'react';
import { MapPin, Navigation, Star } from 'lucide-react';

// Define the interface for location details to ensure type safety
interface LocationDetails {
    name: string;
    description: string;
    coordinates: { lat: number; lng: number };
    address: string;
    highlights: string[];
    activities: string[];
    bestTime: string;
    rating: number;
    reviews: number;
}

const Location: React.FC = () => {
    // Hardcoded location data for Veligandu Island Beach
    const location: LocationDetails = {
        name: 'Veligandu Island Beach',
        description:
            'A pristine tropical paradise in the Maldives featuring crystal-clear turquoise waters, powdery white sand beaches, and vibrant coral reefs.',
        coordinates: { lat: 4.2619, lng: 73.4481 },
        address: 'Veligandu Island Resort & Spa, North Ari Atoll, Maldives',
        highlights: [
            'Crystal clear turquoise waters',
            'Pristine white sand beaches',
            'World-class snorkeling and diving',
            'Overwater bungalows',
            'Sunset dolphin cruises',
            'Private beach access',
        ],
        activities: [
            'Snorkeling & Diving',
            'Sunset Cruises',
            'Water Sports',
            'Spa Treatments',
            'Fine Dining',
            'Photography Tours',
        ],
        bestTime: 'November to April (Dry Season)',
        rating: 4.8,
        reviews: 2847,
    };

    /**
     * Function to open various map applications based on the provided type.
     * It constructs the appropriate URL and opens it in a new tab.
     * @param type - The type of map to open ('google', 'apple', 'waze', 'bing')
     */
    const openMap = (type: 'google' | 'apple' | 'waze' | 'bing') => {
        const { lat, lng } = location.coordinates;
        let url = '';
        switch (type) {
            case 'google':
                url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
                break;
            case 'apple':
                url = `http://maps.apple.com/?q=${lat},${lng}`;
                break;
            case 'waze':
                url = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
                break;
            case 'bing':
                url = `https://www.bing.com/maps?cp=${lat}~${lng}&lvl=15`;
                break;
            default:
                // Fallback for unexpected types, though TS should prevent this
                console.error('Invalid map type:', type);
                return;
        }
        // Open the URL in a new blank tab
        window.open(url, '_blank');
    };

    return (
        // Main container with a vibrant gradient background and subtle background image
        <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-50 p-8 relative overflow-hidden font-sans">
            {/* Subtle blurred background image for aesthetic appeal */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-10 blur-xl"
                style={{ backgroundImage: 'url("https://source.unsplash.com/random/1600x900?tropical,beach")' }}
            ></div>

            {/* Main content wrapper, centered and styled as a card */}
            <div className="relative z-10 max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8 md:p-10">
                {/* Location Heading Section */}
                <div className="mb-8">
                    <div className="flex-1 flex justify-center lg:flex-none">
                        <div className="relative group cursor-pointer">
                            <img src="https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67f3e097ecf8211558479251_logo-ocealis-1.png" alt="" className='w-30 h-8' />
                            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-500"></div>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center space-x-5 text-gray-600 mt-3">
                        {/* Location Address */}
                        <span className="flex items-center gap-2">
                            <MapPin size={18} className="text-cyan-500" />
                            <span className="font-medium">North Ari Atoll, Maldives</span>
                        </span>
                        {/* Rating and Reviews */}
                        <span className="flex items-center gap-2">
                            <Star size={18} fill="currentColor" className="text-yellow-500" />
                            <span className="font-medium">{location.rating}</span>{' '}
                            <span className="text-gray-500">({location.reviews} reviews)</span>
                        </span>
                    </div>
                    {/* Location Description */}
                    <p className="mt-5 text-gray-700 leading-relaxed text-lg">
                        {location.description}
                    </p>
                </div>

                {/* Map Options Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                        { label: 'Google Maps', handler: () => openMap('google'), color: 'bg-red-500', icon: 'G' },
                        { label: 'Apple Maps', handler: () => openMap('apple'), color: 'bg-gray-700', icon: '🍎' },
                        { label: 'Waze', handler: () => openMap('waze'), color: 'bg-indigo-500', icon: 'W' },
                        { label: 'Bing Maps', handler: () => openMap('bing'), color: 'bg-emerald-500', icon: 'B' },
                    ].map((map, i) => (
                        <button
                            key={i}
                            onClick={map.handler}
                            className="flex items-center justify-between p-5 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-1"
                        >
                            <div className="flex items-center gap-4">
                                {/* Icon for each map service */}
                                <div className={`w-12 h-12 ${map.color} rounded-lg flex items-center justify-center text-white font-bold text-lg`}>
                                    {map.icon}
                                </div>
                                {/* Map service label and sub-label */}
                                <div className="text-left">
                                    <p className="font-semibold text-gray-800">{map.label}</p>
                                    <p className="text-sm text-gray-500">Navigate with {map.label.split(' ')[0]}</p>
                                </div>
                            </div>
                            {/* Navigation icon */}
                            <Navigation className="w-6 h-6 text-gray-400" />
                        </button>
                    ))}
                </div>

                {/* Coordinates & Address Details Section */}
                <div className="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-700">
                    <p className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-cyan-500" />
                        <span className="font-medium text-base">{location.address}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                        Coordinates: <span className="font-semibold text-gray-800">{location.coordinates.lat}°N</span>,{' '}
                        <span className="font-semibold text-gray-800">{location.coordinates.lng}°E</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Location;
