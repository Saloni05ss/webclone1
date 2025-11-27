import React, { useEffect, useState, useRef } from 'react';

const AboutPart3: React.FC = () => {
    const [parallaxOffset, setParallaxOffset] = useState<number>(0);
    const oceanSectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = (): void => {
            if (!oceanSectionRef.current) return;

            const rect: DOMRect = oceanSectionRef.current.getBoundingClientRect();
            const windowHeight: number = window.innerHeight;

            // Check if the section is in view
            if (rect.top < windowHeight && rect.bottom > 0) {
                // Calculate how much of the section has been scrolled through
                const scrollProgress: number = Math.max(0, windowHeight - rect.top);
                setParallaxOffset(scrollProgress);
            }
        };

        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Calculate upward movement based on section scroll position
    const getParallaxTransform = (multiplier: number = 1): string => {
        return `translateY(-${parallaxOffset * multiplier * 0.3}px)`;
    };

    return (
       <div className="min-h-screen bg-stone-200">
    {/* OCEALIS Component with Parallax */}
    <div
        ref={oceanSectionRef}
        className="pt-40 p-10 flex items-center justify-center overflow-hidden relative min-h-screen"
    >
        <div className="relative max-w-6xl mx-auto px-8 text-center">

            {/* Top Left Floating Image - Beach Scene */}
            <div
                className="absolute 
                    left-2 top-6 
                    md:left-8 md:top-12 
                    lg:-left-45 lg:top-8"
                style={{ transform: getParallaxTransform(0.8) }}
                role="img"
                aria-label="Tropical beach scene - moves slower on scroll"
            >
                <img 
                    src="https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67f542df3f309a29261565c6_gigapixel-less-sharpen-p-2000.webp" 
                    alt="" 
                    className="w-32 h-32 md:w-52 md:h-52 lg:w-70 lg:h-70 object-cover rounded-lg" 
                />
            </div>

            {/* Top Right Floating Image - Modern Architecture */}
            <div
                className="absolute 
                    right-2 top-12 
                    md:right-8 md:top-20 
                    lg:-right-30 lg:top-36"
                style={{ transform: getParallaxTransform(0.7) }}
                role="img"
                aria-label="Modern architecture - moves faster on scroll"
            >
               <img 
                    src="https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67fd16efb2f6bb4c4c36129d_pexels-anasrul-muktafi-129685806-15737033.webp" 
                    alt="" 
                    className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 object-cover rounded-lg"
                />
            </div>

            {/* Bottom Left Image - Nature Scene */}
            <div
                className="absolute 
                    left-4 bottom-32 
                    md:left-6 md:bottom-20 
                    lg:-left-17 lg:-bottom-44"
                style={{ transform: getParallaxTransform(0.3) }}
                role="img"
                aria-label="Nature scene - moves fastest on scroll"
            >
                <img 
                    src="https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67f4136fd82a82d37c6aba69_visualelectric-1744048982585.webp" 
                    alt="" 
                    className="w-16 h-16 md:w-20 md:h-20 lg:w-25 lg:h-25 object-cover rounded-lg"
                />
            </div>

            {/* Bottom Right Image - Ocean Swimming */}
            <div
                className="absolute 
                    right-4 bottom-20 
                    md:right-6 md:bottom-16 
                    lg:-right-10 lg:-bottom-70"
                style={{ transform: getParallaxTransform(0.5) }}
                role="img"
                aria-label="Ocean swimming - moves slowest on scroll"
            >
               <img 
                    src="https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67fd1bcf37d0b5d3718a38d9_1720.webp" 
                    alt="" 
                    className="w-28 h-36 md:w-32 md:h-40 lg:w-40 lg:h-50 object-cover rounded-lg" 
                />
            </div>

            {/* Main Content */}
            <div className="relative z-10">
                {/* Follow us now with icon */}
                <div className="flex items-center justify-center mb-6">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                        <div className="text-white text-sm font-bold">@</div>
                    </div>
                    <span className="text-lg text-blue-600 font-medium">Follow us now</span>
                </div>

                {/* Main OCEALIS heading */}
                <h1 className="text-6xl lg:text-8xl text-blue-800 mb-8 font-bold">
                    @OCEALIS
                </h1>

                <p className="text-lg lg:text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed opacity-90">
                    Discover breathtaking ocean experiences and coastal adventures. Join our community
                    of ocean lovers exploring the world's most beautiful waters and beaches.
                </p>

                {/* Social media engagement section */}
                <div className="mt-12 flex justify-center space-x-8">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">12.5K</div>
                        <div className="text-sm text-slate-500">Followers</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">1.2K</div>
                        <div className="text-sm text-slate-500">Posts</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">850</div>
                        <div className="text-sm text-slate-500">Following</div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</div>
    );
};

export default AboutPart3;