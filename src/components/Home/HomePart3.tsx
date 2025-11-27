import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Property {
    id: number;
    image: string;
}

const properties: Property[] = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 4,
        image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    },
    {
        id: 5,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    }
];

const HomePart3: React.FC = () => {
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


    return (
        <>
            <div className="h-auto bg-stone-200 flex items-center justify-center p-2">
                <div className=" w-full relative">
                    {/* Main Carousel Container */}
                    <div className="relative overflow-hidden rounded-3xl shadow-2xl h-screen">
                        {/* Carousel Track */}
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {properties.map((property) => (
                                <div key={property.id} className="min-w-full relative">
                                    <div
                                        className="h-screen bg-cover bg-center relative z-10"
                                        style={{ backgroundImage: `url(${property.image})` }}
                                    >

                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Navigation Arrows */}
                        <button
                            onClick={previousSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
                        >
                            <ChevronLeft className="w-6 h-6 text-gray-800" />
                        </button>

                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
                        >
                            <ChevronRight className="w-6 h-6 text-gray-800" />
                        </button>

                        {/* Indicators */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
                            {properties.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide
                                        ? 'bg-white scale-125'
                                        : 'bg-white/50 hover:bg-white/75'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Separate Property Details Card - Absolutely Positioned */}
                    <div className="absolute lg:-bottom-20 -bottom-60 lg:left-40 md:left-0 left-3 lg-right-40 right-3 md:right-0 bg-white rounded-2xl shadow-4xl p-6 z-20 transform transition-all duration-700 lg:mx-50 mx-0 md:mx-30 "
                        style={{
                            boxShadow: '10px 10px 50px rgba(0, 0, 0, 1)', // right and top black shadow
                        }}>
                        <h3 className="text-7xl font-light text-gray-800 font-serif">
                            Offers
                        </h3>
                        <h3 className="text-l  text-gray-800 leading-8">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi ratione sequi ab iusto praesentium illo fugiat sed sint nobis hic, ipsa sapiente nam reiciendis minus beatae ullam? Esse ipsam sapiente dolores iste asperiores? Magni accusamus eligendi numquam quo excepturi vero officia praesentium. Odit, quos obcaecati non rem distinctio suscipit sapiente?
                        </h3>


                        <div className="">
                            <Link
                                to="/offer"
                                className="inline-flex items-center text-slate-800 font-semibold text-lg hover:text-sky-600 transition-colors duration-300 group z-40 mt-5"
                            >
                                <span className="w-2 h-2 bg-sky-600 rounded-full mr-3"></span>
                                Learn More
                                <div className="ml-2 w-0 group-hover:w-12 h-0.5 bg-sky-600 transition-all duration-300"></div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default HomePart3;