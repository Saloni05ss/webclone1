import React, { useState, useEffect, useRef } from 'react';

// Define the props for the ParallaxSection component
interface ParallaxSectionProps {
    images: { src: string; alt: string }[];
    bgGradient: string;
    maxTilt: number;
    maxTranslate: number;
    sectionId: string;
    subtitle: string;
    title: string;
    description: string;
    price: string; // Added price prop
    buttonText: string;
    isLeftAligned: boolean;
}

const ParallaxSection: React.FC<ParallaxSectionProps> = ({
    images,
    bgGradient,
    maxTilt,
    maxTranslate,
    subtitle,
    title,
    description,
    price, // Destructure price prop
    isLeftAligned,
}) => {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isInView, setIsInView] = useState(false);
    const [screenSize, setScreenSize] = useState('lg');
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const updateScreenSize = () => {
            const width = window.innerWidth;
            if (width < 640) setScreenSize('sm');
            else if (width < 768) setScreenSize('md');
            else if (width < 1024) setScreenSize('lg');
            else setScreenSize('xl');
        };

        updateScreenSize();
        window.addEventListener('resize', updateScreenSize);

        return () => window.removeEventListener('resize', updateScreenSize);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current || !isInView) return;
            const rect = containerRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const elementTop = rect.top;
            const elementHeight = rect.height;
            const progress = Math.max(0, Math.min(1, (windowHeight - elementTop) / (windowHeight + elementHeight)));
            setScrollProgress(progress);
        };

        const handleIntersection = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                setIsInView(entry.isIntersecting);
            });
        };

        const observer = new IntersectionObserver(handleIntersection, {
            threshold: 0.1,
            rootMargin: '50px',
        });

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, [isInView]);

    // Responsive dimensions and effects
    const getResponsiveDimensions = () => {
        switch (screenSize) {
            case 'sm':
                return { width: 280, height: 380, tiltMultiplier: 0.3, translateMultiplier: 0.2 };
            case 'md':
                return { width: 320, height: 420, tiltMultiplier: 0.5, translateMultiplier: 0.4 };
            case 'lg':
                return { width: 360, height: 480, tiltMultiplier: 0.7, translateMultiplier: 0.6 };
            default:
                return { width: 400, height: 550, tiltMultiplier: 1, translateMultiplier: 1 };
        }
    };

    const { width, height, tiltMultiplier, translateMultiplier } = getResponsiveDimensions();

    const mainImageTransform = `
        rotate(${-scrollProgress * maxTilt * tiltMultiplier}deg)
        translateX(${-scrollProgress * maxTranslate * translateMultiplier}px)
        translateY(${scrollProgress * 30 * tiltMultiplier}px)
        scale(${1 + scrollProgress * 0.1 * tiltMultiplier})
    `;

    const bgBoxTransform = `
        rotate(${scrollProgress * maxTilt * tiltMultiplier}deg)
        translateX(${scrollProgress * (maxTranslate * 0.5) * translateMultiplier}px)
        translateY(${-scrollProgress * 20 * tiltMultiplier}px)
        scale(${1 + scrollProgress * 0.05 * tiltMultiplier})
    `;

    return (
        <div
            ref={containerRef}
            className={`relative min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12 py-8 md:py-0 ${bgGradient}`}
        >
            <div className={`flex flex-col md:flex-row items-center justify-between w-full max-w-7xl gap-6 md:gap-8 lg:gap-10`}>
                {/* Text Content */}
                <div className={`w-full md:w-1/2 ${isLeftAligned ? "md:order-1 md:pr-4 lg:pr-10" : "md:order-2 md:pl-4 lg:pl-10"} text-center md:text-left`}>
                    <span className="text-xs sm:text-sm text-blue-600 uppercase tracking-widest font-semibold">{subtitle}</span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-gray-900 mt-2 sm:mt-3 mb-3 sm:mb-5 leading-tight">{title}</h2>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
                        {description}
                    </p>
                    <div className="my-4 sm:my-6">
                        <span className="text-2xl sm:text-3xl font-bold text-green-700">{price}</span>
                        <span className="text-sm sm:text-base lg:text-lg text-gray-600 ml-2">per person</span>
                    </div>
                    <button className="inline-flex items-center text-slate-800 font-semibold text-sm sm:text-base lg:text-lg hover:text-sky-600 transition-colors duration-300 group z-40">
                        <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-sky-600 rounded-full mr-3"></span>
                        View Experience
                        <div className="ml-2 w-0 group-hover:w-8 sm:group-hover:w-12 h-0.5 bg-sky-600 transition-all duration-300"></div>
                    </button>
                </div>

                {/* Image */}
                <div className={`relative w-full md:w-1/2 flex justify-center ${isLeftAligned ? 'md:order-2' : 'md:order-1'} mt-6 md:mt-0`}>
                    {/* Background box */}
                    <div
                        className="absolute transition-transform duration-100 ease-out z-0"
                        style={{ 
                            transform: bgBoxTransform,
                            width: `${width}px`,
                            height: `${height}px`
                        }}
                    >
                        <div className="w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl border border-white/20 sm:border-2 sm:border-white/30 backdrop-blur-sm bg-gray-300">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                    </div>

                    {/* Main image */}
                    <div
                        className="relative transition-transform duration-100 ease-out z-20"
                        style={{ 
                            transform: mainImageTransform,
                            width: `${width}px`,
                            height: `${height}px`
                        }}
                    >
                        <div className="w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl border-2 sm:border-4 border-white/30 backdrop-blur-sm">
                            <img
                                src={images[0].src}
                                alt={images[0].alt}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.src = `https://placehold.co/${width}x${height}/cccccc/333333?text=Image+Error`;
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const OfferPart1: React.FC = () => {
    const section1Images = [
        {
            src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=500&fit=crop&crop=center",
            alt: "Tropical beach"
        },
    ];

    const section2Images = [
        {
            src: "https://images.unsplash.com/photo-1418489098061-ce87b5dc3aee?w=400&h=500&fit=crop&crop=center",
            alt: "Mountain landscape"
        },
    ];

    const section3Images = [
        {
            src: "https://images.unsplash.com/photo-1418489098061-ce87b5dc3aee?w=400&h=500&fit=crop&crop=center",
            alt: "Desert dunes"
        },
    ];

    return (
        <div className="min-h-screen font-sans bg-white">
            <ParallaxSection
                images={section1Images}
                bgGradient="bg-stone-200"
                maxTilt={30}
                maxTranslate={60}
                sectionId="section1"
                subtitle="Experience"
                title="Coastal Serenity"
                description="Immerse yourself in the tranquility of the coast. Feel the gentle breeze and the warmth of the sun as you unwind in this idyllic setting."
                price="$499"
                buttonText="View experience"
                isLeftAligned={true}
            />
            <ParallaxSection
                images={section2Images}
                bgGradient="bg-stone-200"
                maxTilt={25}
                maxTranslate={80}
                sectionId="section2"
                subtitle="Adventure"
                title="Peak Explorations"
                description="Discover breathtaking vistas and conquer majestic heights. Experience the thrill of mountain exploration."
                price="$799"
                buttonText="Start your journey"
                isLeftAligned={false}
            />
            <ParallaxSection
                images={section3Images}
                bgGradient="bg-stone-200"
                maxTilt={35}
                maxTranslate={70}
                sectionId="section3"
                subtitle="Nature"
                title="Diverse Landscapes"
                description="From the serene silence of the desert to the vibrant life within the forest, explore the beauty of diverse ecosystems."
                price="$349"
                buttonText="Explore nature"
                isLeftAligned={true}
            />
        </div>
    );
};

export default OfferPart1;