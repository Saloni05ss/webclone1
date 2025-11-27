// import React from 'react';
// import { Link } from 'react-router-dom';

// const HomePart1: React.FC = () => {
//     return (
//         <div className="min-h-screen bg-gradient-to-br from-stone-100 to-stone-200 overflow-x-hidden relative">
//             {/* Global Floating Animation Styles */}
//             <style>{`
//         @keyframes floatSlow {
//           0%, 100% { transform: translateY(0px) rotate(0deg); }
//           50% { transform: translateY(-20px) rotate(1deg); }
//         }
//         @keyframes floatMedium {
//           0%, 100% { transform: translateY(0px) rotate(0deg); }
//           33% { transform: translateY(-15px) rotate(-1deg); }
//           66% { transform: translateY(-8px) rotate(1deg); }
//         }
//         @keyframes floatGentle {
//           0%, 100% { transform: translateY(0px) rotate(0deg); }
//           50% { transform: translateY(-12px) rotate(0.5deg); }
//         }
//         @keyframes sway {
//           0%, 100% { transform: rotate(-3deg) translateY(0px); }
//           50% { transform: rotate(3deg) translateY(-10px); }
//         }
//         @keyframes bob {
//           0%, 100% { transform: translateY(0px) rotate(0deg); }
//           25% { transform: translateY(-12px) rotate(2deg); }
//           75% { transform: translateY(-6px) rotate(-1deg); }
//         }
//         @keyframes floatBounce {
//           0%, 100% { transform: translateY(0px) scale(1); }
//           50% { transform: translateY(-8px) scale(1.02); }
//         }
//       `}</style>
//             {/* Logo */}
//             <div
//                 className="absolute top-6 right-6 md:top-10 md:right-10 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-sky-400 to-blue-500 rounded-full flex items-center justify-center shadow-xl z-30"
//                 style={{
//                     animation: 'floatBounce 4s ease-in-out infinite'
//                 }}
//             >
//                 <div className="text-white text-2xl md:text-3xl">🌊</div>
//             </div>

//             {/* Main Content Container */}
//             <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24 relative z-40 m-5">
//                 <div className="max-w-lg md:max-w-xl lg:max-w-2xl">
//                     <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-slate-800 leading-tight mb-6 md:mb-8 ">
//                         A Paradise of
//                         <br />
//                         <span className="italic text-sky-600">Turquoise Waters</span>
//                         <br />
//                         & Serenity
//                     </h1>

//                     <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-md  font-bold">
//                         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis.
//                     </p>

//                     <Link
//                         to="/about"
//                         className="inline-flex items-center text-slate-800 font-semibold text-lg hover:text-sky-600 transition-colors duration-300 group z-40"
//                     >
//                         <span className="w-2 h-2 bg-sky-600 rounded-full mr-3"></span>
//                         About us
//                         <div className="ml-2 w-0 group-hover:w-12 h-0.5 bg-sky-600 transition-all duration-300"></div>
//                     </Link>
//                 </div>
//             </div>

//             {/* Floating Pool Image */}
//             <div
//                 className="absolute top-20 md:top-32 lg:top-24 right-4 md:right-16 lg:right-24 w-72 md:w-96 lg:w-[28rem] h-48 md:h-64 lg:h-72 z-20"
//                 style={{
//                     animation: 'floatSlow 8s ease-in-out infinite'
//                 }}
//             >
//                 <div className="relative w-full h-full">
//                     <img
//                         src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
//                         alt="Luxury pool with lounge chairs"
//                         className="w-full h-full object-cover rounded-2xl md:rounded-3xl shadow-2xl hover:scale-105 hover:rotate-1 transition-transform duration-500 ease-out"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-sky-600/20 to-transparent rounded-2xl md:rounded-3xl"></div>
//                 </div>
//             </div>

//              {/* Floating Pool Image */}
//             <div
//                 className="absolute top-25 md:top-36 lg:top-30 right-0 md:right-10 lg:right-18 w-72 md:w-96 lg:w-[28rem] h-48 md:h-64 lg:h-72 z-20"
//                 style={{
//                     animation: 'floatSlow 8s ease-in-out infinite'
//                 }}
//             >
//                 <div className="relative w-full h-full">
//                     <div className="absolute inset-0 bg-gradient-to-t from-sky-600/20 to-transparent rounded-2xl md:rounded-3xl"></div>
//                 </div>
//             </div>

//             {/* Floating Coconut Image */}
//             <div
//                 className="absolute bottom-40 md:bottom-30 lg:bottom-10 right-30 md:right-62 lg:right-78 w-32 md:w-40 lg:w-48 h-32 md:h-40 lg:h-48 z-15"
//                 style={{
//                     animation: 'floatMedium 10s ease-in-out infinite'
//                 }}
//             >
//                 <div className="relative w-full h-full">
//                     <img
//                         src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9-g1TI6VzS-3if6ExBX_1_wKu-RwY4Ux4ng&s"
//                         alt="Fresh coconut drink"
//                         className="w-full h-full object-cover rounded-full shadow-xl hover:scale-110 hover:-rotate-2 transition-transform duration-500 ease-out"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-br from-amber-300/30 to-orange-400/30 rounded-full"></div>
//                 </div>
//             </div>

//             {/* Floating Beach Image - Hidden on small screens */}
//             <div
//                 className="hidden lg:block absolute top-1/2 right-2 w-56 h-40 z-10"
//                 style={{
//                     animation: 'floatGentle 12s ease-in-out infinite'
//                 }}
//             >
//                 <div className="relative w-full h-full">
//                     <img
//                         src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
//                         alt="Tropical beach scene"
//                         className="w-full h-full object-cover rounded-xl shadow-lg hover:scale-105 hover:rotate-2 transition-transform duration-700 ease-out opacity-80"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-xl"></div>
//                 </div>
//             </div>

//             {/* Floating Palm Tree Image - Mobile friendly positioning */}
//             <div
//                 className="absolute lg:top-110 md:top-100 top-80 left-1  w-24 md:w-32 lg:w-40 h-32 md:h-40 lg:h-48 z-12"
//                 style={{
//                     animation: 'sway 14s ease-in-out infinite'
//                 }}
//             >
//                 <div className="relative w-full h-full">
//                     <img
//                         src="https://static.vecteezy.com/system/resources/thumbnails/004/448/870/small/palm-tree-silhouette-detail-illustration-black-and-white-vector.jpg"
//                         alt="Palm tree against sky"
//                         className="w-full h-full object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-500 ease-out opacity-50"
//                     />
//                 </div>
//             </div>



//         </div>
//     );
// };

// export default HomePart1;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const HomePart1: React.FC = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Calculate upward movement based on scroll position
    const getTransform = (multipliery: number = 1, multiplierx: number = 0) => {
        return `translateY(-${scrollY * multipliery * 0.3}px)
       translateX(${scrollY * multiplierx * 0.3}px) `;
    };

    return (
        <div className="h-auto pb-20 bg-stone-200  overflow-x-hidden overflow-y-hidden relative">

            {/* Main Content Container */}
            <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-6 md:py-24 relative z-40 m-5">
                <div className="max-w-lg md:max-w-xl lg:max-w-2xl">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-slate-800 leading-tight mb-6 md:mb-8 ">
                        A Paradise of
                        <br />
                        <span className="italic text-sky-600">Turquoise Waters</span>
                        <br />
                        & Serenity
                    </h1>

                    <p className="text-slate-600 text-sm md:text-lg leading-relaxed mb-8 md:mb-10 max-w-md  font-bold mr-70 md:mr-50 lg:mr-30">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis.
                    </p>

                    <Link
                        to="/about"
                        className="inline-flex items-center text-slate-800 font-semibold text-lg hover:text-sky-600 transition-colors duration-300 group z-40"
                    >
                        <span className="w-2 h-2 bg-sky-600 rounded-full mr-3"></span>
                        About us
                        <div className="ml-2 w-0 group-hover:w-12 h-0.5 bg-sky-600 transition-all duration-300"></div>
                    </Link>
                </div>
            </div>

            {/* Floating Pool Image */}
            <div
                className="absolute top-50 md:top-52 lg:top-80 right-4 md:right-16 lg:right-60 w-72 md:w-96 lg:w-[30rem] h-68 md:h-80 lg:h-130 z-20"
                style={{ transform: getTransform(1.2) }}
            >
                <div className="relative w-full h-full">
                    <img
                        src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                        alt="Luxury pool with lounge chairs"
                        className="w-full h-full object-cover rounded-2xl md:rounded-3xl shadow-2xl hover:scale-105 hover:rotate-1 transition-transform duration-500 ease-out"
                    />

                </div>
            </div>

            {/* Floating Pool Image bg */}
            <div
                className="absolute top-45 md:top-48 lg:top-85 right-7 md:right-20 lg:right-55 w-72 md:w-96 lg:w-[30rem] h-68 md:h-80 lg:h-130 "
               style={{ transform: getTransform(1,0.5) }}
            >
                <div className="relative w-full h-full">
                    <div className="absolute inset-0 bg-gradient-to-t from-sky-600/20 to-transparent rounded-2xl md:rounded-3xl"></div>
                </div>
            </div>

            {/* Floating Coconut Image */}
            <div
                className="absolute top-40 md:bottom-30 lg:top-45 right-30 md:right-62 lg:right-148 w-32 md:w-40 lg:w-48 h-32 md:h-40 lg:h-48 z-40"
                style={{ transform: getTransform(1.1) }}
            >
                <div className="relative w-full h-full">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9-g1TI6VzS-3if6ExBX_1_wKu-RwY4Ux4ng&s"
                        alt="Fresh coconut drink"
                        className="w-full h-full object-cover rounded-full shadow-xl hover:scale-110 hover:-rotate-2 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-300/30 to-orange-400/30 rounded-full"></div>
                </div>
            </div>

            {/* Floating Beach Image - Hidden on small screens */}
            <div
                className="hidden lg:block absolute top-200 right-150 w-56 h-40 z-30 rounded-full"
                style={{ transform: getTransform(1.5) }}
            >
                <div className="relative w-full h-full">
                    <img
                        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                        alt="Tropical beach scene"
                        className="w-full h-full object-cover  shadow-lg hover:scale-105 hover:rotate-2 transition-transform duration-700 ease-out "
                    />
                </div>
            </div>

            {/* Floating Palm Tree Image - Mobile friendly positioning
            <div
                className="absolute lg:top-110 md:top-100 top-80 left-1  w-24 md:w-32 lg:w-40 h-32 md:h-40 lg:h-48 z-12"
                style={{ transform: getTransform(0.6) }}
            >
                <div className="relative w-full h-full">
                    <img
                        src="https://static.vecteezy.com/system/resources/thumbnails/004/448/870/small/palm-tree-silhouette-detail-illustration-black-and-white-vector.jpg"
                        alt="Palm tree against sky"
                        className="w-full h-full object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-500 ease-out opacity-50"
                    />
                </div>
            </div> */}
        </div>
    );
};

export default HomePart1;