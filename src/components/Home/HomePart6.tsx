import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const HomePart6 = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const element = sectionRef.current;
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate when element enters and exits viewport
      const elementTop = rect.top;
      const elementHeight = rect.height;

      // Start animation when element is 80% visible from bottom
      const startPoint = windowHeight * 0.8;
      // End animation when element is 20% from top
      const endPoint = -elementHeight * 0.2;

      if (elementTop <= startPoint && elementTop >= endPoint) {
        // Calculate progress (0 to 1)
        const progress = (startPoint - elementTop) / (startPoint - endPoint);
        setScrollProgress(Math.min(Math.max(progress, 0), 1));
      } else if (elementTop > startPoint) {
        setScrollProgress(0);
      } else if (elementTop < endPoint) {
        setScrollProgress(1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animation calculations based on scroll progress
  const getLeftCardTransform = () => {
    const progress = scrollProgress;
    let translateX = 0;
    let translateY = 0;
    let scale = 1;
    let rotate = 0;
    let opacity = 1;

    if (progress <= 0.3) {
      // First phase (0-30%): Stay in position, only zoom in
      const phase = progress / 0.3;
      translateX = 0;
      translateY = 0;
      scale = 1 + 0.1 * phase; // Zoom in from 1 to 1.2
      rotate = 0;
      opacity = 1;
    } else {
      // Second phase (30-100%): Spread out while maintaining scale
      const phase = (progress - 0.3) / 0.7;
      translateX = -200 * phase;
      translateY = 50 * phase;
      scale = 1.1; // Keep the zoomed scale
      rotate = -3 * phase;
      opacity = 1 - 0.1 * phase;
    }
    return {
      transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
      opacity
    };
  };

  const getRightCardTransform = () => {
    const progress = scrollProgress;
    let translateX = 0;
    let translateY = 0;
    let scale = 1;
    let rotate = 0;
    let opacity = 1;

    if (progress <= 0.3) {
      // First phase (0-30%): Stay in position, only zoom in
      const phase = progress / 0.3;
      translateX = 0;
      translateY = 0;
      scale = 1 + 0.1 * phase; // Zoom in from 1 to 1.2
      rotate = 0;
      opacity = 1;
    } else {
      // Second phase (30-100%): Spread out while maintaining scale
      const phase = (progress - 0.3) / 0.7;
      translateX = 200 * phase;
      translateY = -50 * phase;
      scale = 1.1; // Keep the zoomed scale
      rotate = 3 * phase;
      opacity = 1 - 0.1 * phase;
    }

    return {
      transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
      opacity
    };
  };

  const getCenterCardTransform = () => {
    const progress = scrollProgress;
    let translateY = 0;
    let scale = 1;
    let opacity = 1;

    if (progress <= 0.3) {
      const phase = progress / 0.3;
      translateY = 0;
      scale = 1 + 0.1 * phase;
      opacity = 1;
    } else {
      // Second phase (30-50%): Move vertically while maintaining scale
      const phase = (progress - 0.3) / 0.7;
      scale = 1.1; // Keep the zoomed scale
      opacity = 1 - 0.15 * phase;
    }

    return {
      transform: `translateY(${translateY}px) scale(${scale})`,
      opacity
    };
  };

  return (
    <div
      ref={sectionRef}
      className="h-screen bg-[url('https://c4.wallpaperflare.com/wallpaper/161/296/845/nature-sea-water-turquoise-wallpaper-preview.jpg')] bg-cover overflow-hidden relative flex items-center justify-center pt-7 pb-20 pr-20"
    >
      <div className="relative w-80 h-60 flex items-center justify-center">
        {/* Card 1: Moves Left */}
        <Link to='/gallery'>
          <div
            className="absolute m-5  lg:w-64 w-54 lg:h-40 h-30 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-700 text-xl font-semibold p-4 transition-all duration-100 ease-out"
            style={{
              ...getLeftCardTransform(),
              zIndex: 15
            }}
            title="Click here to explore Gallery"
          >
            <div className="card card-left absolute w-[300px] h-[380px] bg-white rounded-2xl overflow-hidden shadow-xl cursor-pointer transition-all duration-300 ease-in-out hover:translate-y-[-10px] hover:scale-[1.02] hover:shadow-2xl z-1">
              <img
                src="https://c4.wallpaperflare.com/wallpaper/161/296/845/nature-sea-water-turquoise-wallpaper-preview.jpg"
                alt="Underwater Adventure"
                className="card-image w-full h-[250px] object-cover transition-transform duration-600 ease-in-out hover:scale-[1.05]"
              />
              <div className="card-content p-5 h-[130px] bg-gradient-to-b from-white to-gray-50">
                <div className="card-title text-xl font-semibold text-[#2c3e50] mb-2">Diving Experience</div>
                <div className="card-subtitle text-base text-[#7f8c8d] italic leading-tight">Full underwater adventure with marine life exploration and coral reefs</div>
              </div>
            </div>
          </div>
        </Link>

        {/* Card 2: Remains Central (mostly vertical movement) */}
        <Link to='/gallery'>
          <div
            className="absolute  m-5  lg:w-64 w-54 lg:h-40 h-30 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-700 text-xl font-semibold p-4 transition-all duration-100 ease-out"
            style={{
              ...getCenterCardTransform(),
              zIndex: 20
            }}
            title="Click here to explore Gallery"
          >
            <div className="card card-center absolute w-[300px] h-[380px] bg-white rounded-2xl overflow-hidden shadow-xl cursor-pointer transition-all duration-300 ease-in-out hover:translate-y-[-10px] hover:scale-[1.02] hover:shadow-2xl z-3">
              <img
                src="https://c4.wallpaperflare.com/wallpaper/161/296/845/nature-sea-water-turquoise-wallpaper-preview.jpg"
                alt="Infinity Pool Paradise"
                className="card-image w-full h-[250px] object-cover transition-transform duration-600 ease-in-out hover:scale-[1.05]"
              />
              <div className="card-content p-5 h-[130px] bg-gradient-to-b from-white to-gray-50">
                <div className="card-title text-xl font-semibold text-[#2c3e50] mb-2">Infinity Pool Paradise</div>
                <div className="card-subtitle text-base text-[#7f8c8d] italic leading-tight">Luxury resort experience with breathtaking ocean views and premium amenities</div>
              </div>
            </div>
          </div>
        </Link>

        {/* Card 3: Moves Right */}
        <Link to='/gallery'>
          <div
            className="absolute hidden lg:flex md:flex m-5   lg:w-64 w-54 lg:h-40 h-30 bg-white rounded-xl shadow-lg  items-center justify-center text-slate-700 text-xl font-semibold p-4 transition-all duration-100 ease-out"
            style={{
              ...getRightCardTransform(),
              zIndex: 10
            }}
            title="Click here to explore Gallery"
          >
            <div className="card card-right absolute w-[300px] h-[380px] bg-white rounded-2xl overflow-hidden shadow-xl cursor-pointer transition-all duration-300 ease-in-out hover:translate-y-[-10px] hover:scale-[1.02] hover:shadow-2xl z-2">
              <img
                src="https://c4.wallpaperflare.com/wallpaper/161/296/845/nature-sea-water-turquoise-wallpaper-preview.jpg"
                alt="Seaside Dining"
                className="card-image w-full h-[250px] object-cover transition-transform duration-600 ease-in-out hover:scale-[1.05]"
              />
              <div className="card-content p-5 h-[130px] bg-gradient-to-b from-white to-gray-50">
                <div className="card-title text-xl font-semibold text-[#2c3e50] mb-2">Seaside Dining</div>
                <div className="card-subtitle text-base text-[#7f8c8d] italic leading-tight">Exquisite oceanfront restaurant with Mediterranean cuisine and sunset views</div>
              </div>
            </div>
          </div>
        </Link>
      </div>

    </div>
  );
};

export default HomePart6;