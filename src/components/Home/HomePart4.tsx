// import React from 'react';

// const HomePart4: React.FC = () => {
//   return (
//     <div className="mt-40 p-10 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center overflow-hidden relative">



//       <div className="relative max-w-6xl mx-auto px-8 text-center">

//         {/* Top Left Floating Image - Camera */}
//         <div className="absolute left-12 top-6 lg:left-20 lg:top-8">
//           <div className="animate-float-gentle">
//             <div className="w-16 h-16 lg:w-40 lg:h-40  shadow-lg p-3 backdrop-blur-sm bg-opacity-80">
//               <img src="https://spunout.ie/wp-content/uploads/2023/09/surfing-946x630.jpg" alt="" />
//             </div>
//           </div>
//         </div>

//         {/* Top Right Floating Image - Compass */}
//         <div className="absolute right-12 top-12 lg:right-20 lg:top-16">
//           <div className="animate-float-gentle-reverse">
//             <div className="w-16 h-16 lg:w-40 lg:h-40  shadow-lg p-3 backdrop-blur-sm bg-opacity-80">
//               <img src="https://spunout.ie/wp-content/uploads/2023/09/surfing-946x630.jpg" alt="" />
//             </div>
//           </div>
//         </div>




//         {/* Main Content */}
//         <div className="relative z-10">
//           <h1 className="text-6xl lg:text-8xl font-light text-slate-800 mb-8 tracking-wide animate-title-glow">
//             Experiences
//           </h1>

//           <p className="text-lg lg:text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed opacity-90 animate-fade-in-up mt-30">
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros
//             elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.
//           </p>
//         </div>

//       </div>

//       <style >{`
        
//         @keyframes floatUp {
//           0% {
//             transform: translateY(100vh);
//             opacity: 0;
//           }
//           10% {
//             opacity: 1;
//           }
//           90% {
//             opacity: 1;
//           }
//           100% {
//             transform: translateY(-80vh);
//             opacity: 0;
//           }
//         }
        
//         @keyframes float-gentle {
//           0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
//           50% { transform: translateY(-10px) rotate(5deg) scale(1.05); }
//         }
        
//         @keyframes float-gentle-reverse {
//           0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
//           50% { transform: translateY(-12px) rotate(-5deg) scale(1.03); }
//         }

//         .animate-float-gentle {
//           animation: float-gentle 4s ease-in-out infinite;
//           animation-delay: -1s;
//         }
        
//         .animate-float-gentle-reverse {
//           animation: float-gentle-reverse 5s ease-in-out infinite;
//           animation-delay: -2s;
//         }
        
//       `}</style>
//     </div>
//   );
// };

// export default HomePart4;

import { useEffect, useRef, useState } from 'react';

const HomePart4 = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.getBoundingClientRect().top;
      const offset = window.innerHeight - sectionTop; // how much of the section is scrolled into view
      setScrollOffset(Math.max(0, offset));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getParallaxTransform = (multiplier = 1) => {
    const scrollAmount = scrollOffset * multiplier * 0.3;
    return `translateY(-${scrollAmount}px)`;
  };

  return (
    <div ref={sectionRef} className=" bg-stone-200 overflow-hidden">

      <div className="p-10 bg-stone-200 flex items-center justify-center relative  pt-100">
        {/* ↑ Adjusts vertical position after 4 screen heights */}

        <div className="relative max-w-6xl mx-auto px-8 text-center">

          {/* Floating Images */}

          <div
            className="absolute left-8 bottom-20 lg:left-16 lg:bottom-24 transition-transform duration-300"
            style={{ transform: getParallaxTransform(0.2) }}
          >
            <div className="w-12 h-12 lg:w-32 lg:h-32 shadow-lg p-2 backdrop-blur-sm bg-white/80 rounded-xl hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Beach experience"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          <div
            className="absolute right-8 bottom-32 lg:right-16 lg:bottom-40 transition-transform duration-300"
            style={{ transform: getParallaxTransform(0.2) }}
          >
            <div className="w-12 h-12 lg:w-32 lg:h-32 shadow-lg p-2 backdrop-blur-sm bg-white/80 rounded-xl hover:scale-105 transition-transform duration-300">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Tropical experience"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10">
            <h1 className="text-6xl lg:text-8xl font-bold text-slate-800 mb-8 tracking-wide">
              Experiences
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed opacity-90">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros
              elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HomePart4;
