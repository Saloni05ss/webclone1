import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Users, Home, Bed } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Property {
    id: number;
    type: string;
    name: string;
    description: string;
    people: number;
    sqft: number;
    beds: number;
    image: string;
}

const properties: Property[] = [
    {
        id: 1,
        type: 'Private House',
        name: 'Coconut Grove',
        description: 'Phasellus nec est purus. Nam quis justo dictum, dapibus neque nec, commodo ligula. Nam ac nulla urna.',
        people: 2,
        sqft: 450,
        beds: 1,
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 2,
        type: 'Luxury Villa',
        name: 'Paradise Villa',
        description: 'Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui.',
        people: 6,
        sqft: 1200,
        beds: 3,
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 3,
        type: 'Beachfront Bungalow',
        name: 'Ocean Breeze',
        description: 'Donec rutrum congue leo eget malesuada. Vivamus suscipit tortor eget felis porttitor volutpat.',
        people: 4,
        sqft: 800,
        beds: 2,
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 4,
        type: 'Resort Suite',
        name: 'Tropical Haven',
        description: 'Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Pellentesque habitant morbi tristique senectus.',
        people: 2,
        sqft: 600,
        beds: 1,
        image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 5,
        type: 'Private Estate',
        name: 'Sunset Retreat',
        description: 'Nulla quis lorem ut libero malesuada feugiat. Proin eget tortor risus. Cras ultricies ligula sed magna dictum porta.',
        people: 8,
        sqft: 2000,
        beds: 4,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    }
];

const HomePart2: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = properties.length;

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
    };

    const previousSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    // Auto-advance carousel
    useEffect(() => {
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, []);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') previousSlide();
            if (e.key === 'ArrowRight') nextSlide();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const currentProperty = properties[currentSlide];

    return (
        // <div className='bg-stone-200'>
        //     <h3 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif  leading-tight tracking-tighter p-4 text-center bg-gradient-to-r from-sky-400 to-sky-900 text-transparent bg-clip-text">
        //         ACCOMMODATIONS
        //     </h3>
        //     <div className="h-auto bg-stone-200 flex items-center justify-center p-2">
        //         <div className="max-w-7xl w-full relative">
        //             {/* Main Carousel Container */}
        //             <div className="relative overflow-hidden rounded-3xl shadow-2xl">
        //                 {/* Carousel Track */}
        //                 <div
        //                     className="flex transition-transform duration-700 ease-in-out"
        //                     style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        //                 >
        //                     {properties.map((property) => (
        //                         <div key={property.id} className="min-w-full relative">
        //                             <div
        //                                 className="h-150 w-full bg-cover bg-center relative"
        //                                 style={{ backgroundImage: `url(${property.image})` }}
        //                             >
        //                                 {/* Gradient Overlay */}
        //                                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />


        //                             </div>
        //                         </div>
        //                     ))}
        //                 </div>

        //                 {/* Navigation Arrows */}
        //                 <button
        //                     onClick={previousSlide}
        //                     className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
        //                 >
        //                     <ChevronLeft className="w-6 h-6 text-gray-800" />
        //                 </button>

        //                 <button
        //                     onClick={nextSlide}
        //                     className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
        //                 >
        //                     <ChevronRight className="w-6 h-6 text-gray-800" />
        //                 </button>

        //                 {/* Indicators */}
        //                 <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        //                     {properties.map((_, index) => (
        //                         <button
        //                             key={index}
        //                             onClick={() => goToSlide(index)}
        //                             className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide
        //                                 ? 'bg-white scale-125'
        //                                 : 'bg-white/50 hover:bg-white/75'
        //                                 }`}
        //                         />
        //                     ))}
        //                 </div>
        //             </div>

        //             {/* Separate Property Details Card - Absolutely Positioned */}
        //             <div className="absolute -bottom-20 -left-10 right-8 bg-white rounded-2xl shadow-xl p-6 z-20 transform transition-all duration-700 mr-170">
        //                 {/* Property Name and Type */}
        //                 <div className="mb-4">
        //                     <div className="text-sm font-medium tracking-widest uppercase text-blue-500 mb-1">
        //                         {currentProperty.type}
        //                     </div>
        //                     <h3 className="text-3xl font-light text-gray-800 font-serif">
        //                         {currentProperty.name}
        //                     </h3>
        //                     <h3 className="text-slate-600 text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-md  font-bold  p-2">
        //                         {currentProperty.description}
        //                     </h3>
        //                 </div>

        //                 {/* Property Details and Book Button */}
        //                 <div className="flex items-center justify-between">
        //                     <div className="flex items-center space-x-8">
        //                         <div className="flex items-center space-x-2 text-gray-600">
        //                             <Users className="w-5 h-5 text-blue-500" />
        //                             <span className="font-medium">{currentProperty.people} people</span>
        //                         </div>

        //                         <div className="flex items-center space-x-2 text-gray-600">
        //                             <Home className="w-5 h-5 text-blue-500" />
        //                             <span className="font-medium">{currentProperty.sqft.toLocaleString()} sq. ft</span>
        //                         </div>

        //                         <div className="flex items-center space-x-2 text-gray-600">
        //                             <Bed className="w-5 h-5 text-blue-500" />
        //                             <span className="font-medium">{currentProperty.beds} bed{currentProperty.beds > 1 ? 's' : ''}</span>
        //                         </div>
        //                     </div>

        //                     <Link to='/book'>
        //                         <div className="bg-[#001f3f] flex items-center justify-center">
        //                             <button className="text-white px-8 py-4 border border-white  text-lg">
        //                                 Book now
        //                             </button>
        //                         </div>

        //                     </Link>
        //                 </div>
        //             </div>
        //         </div>
        //     </div>

        // </div>

        <div className='bg-stone-200 min-h-screen'>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif leading-tight tracking-tighter p-4 text-center bg-gradient-to-r from-sky-400 to-sky-900 text-transparent bg-clip-text">
                ACCOMMODATIONS
            </h3>

            <div className="h-auto bg-stone-200 flex items-center justify-center p-2 sm:p-4 lg:p-8">
                <div className="max-w-7xl w-full relative">
                    {/* Main Carousel Container */}
                    <div className="relative overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-xl sm:shadow-2xl">
                        {/* Carousel Track */}
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {properties.map((property) => (
                                <div key={property.id} className="min-w-full relative">
                                    <div
                                        className="h-64 sm:h-80 md:h-96 lg:h-[32rem] xl:h-[36rem] w-full bg-cover bg-center relative"
                                        style={{ backgroundImage: `url(${property.image})` }}
                                    >
                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Navigation Arrows */}
                        <button
                            onClick={previousSlide}
                            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 sm:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
                        >
                            <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6 text-gray-800" />
                        </button>

                        <button
                            onClick={nextSlide}
                            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 sm:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
                        >
                            <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-gray-800" />
                        </button>

                        {/* Indicators */}
                        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 sm:space-x-3 z-10">
                            {properties.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${index === currentSlide
                                        ? 'bg-white scale-125'
                                        : 'bg-white/50 hover:bg-white/75'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Property Details Card - Responsive Positioning */}
                    <div className="relative sm:absolute sm:-bottom-16 md:-bottom-20 lg:-bottom-20 sm:-left-4 md:-left-8 lg:-left-10 sm:right-4 md:right-6 lg:right-8 bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 z-20 transform transition-all duration-700 mt-4 sm:mt-0 lg:mr-150 md:mr-70 mr-0">
                        {/* Property Name and Type */}
                        <div className="mb-4 sm:mb-6">
                            <div className="text-xs sm:text-sm font-medium tracking-widest uppercase text-blue-500 mb-1">
                                {currentProperty.type}
                            </div>
                            <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-gray-800 font-serif mb-2">
                                {currentProperty.name}
                            </h3>
                            <h3 className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 md:mb-10 max-w-full sm:max-w-md font-bold p-2">
                                {currentProperty.description}
                            </h3>
                        </div>

                        {/* Property Details and Book Button */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 ">
                            {/* Property Details - Stack on mobile, inline on larger screens */}
                            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 lg:space-x-8 w-full sm:w-auto">
                                <div className="flex items-center space-x-2 text-gray-600">
                                    <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 flex-shrink-0" />
                                    <span className="font-medium text-sm sm:text-base">{currentProperty.people} people</span>
                                </div>

                                <div className="flex items-center space-x-2 text-gray-600">
                                    <Home className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 flex-shrink-0" />
                                    <span className="font-medium text-sm sm:text-base">{currentProperty.sqft.toLocaleString()} sq. ft</span>
                                </div>

                                <div className="flex items-center space-x-2 text-gray-600">
                                    <Bed className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 flex-shrink-0" />
                                    <span className="font-medium text-sm sm:text-base">{currentProperty.beds} bed{currentProperty.beds > 1 ? 's' : ''}</span>
                                </div>
                            </div>

                            {/* Book Button */}
                            <div className="w-full sm:w-auto mt-4 sm:mt-0">
                                <div className="bg-[#001f3f] flex items-center justify-center border border-white">
                                    <Link to='/book'>
                                        <button
                                            className="w-full sm:w-auto text-white px-6 sm:px-8 py-3 sm:py-4  text-base sm:text-lg font-medium hover:bg-[#002952] transition-colors duration-300"
                                            onClick={() => {
                                                console.log('Booking property:', currentProperty.name);
                                            }}
                                        >
                                            Book now
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default HomePart2;