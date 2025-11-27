import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const NavbarHeader: React.FC = () => {

    return (
        <>
            {/* Header */}
            <header className=' transition-all duration-500 
      '>
                <div className="container mx-auto px-4 ">
                    <div className="flex items-center justify-between h-20">


                        {/* Desktop Menu Button */}
                        <button className="block p-3 rounded-xl hover:bg-slate-700/50 transition-all duration-300 group">
                            <div className="grid grid-cols-3 gap-1.5 w-7 h-7">
                                {[...Array(9)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="w-1 h-1 bg-white rounded-full transition-all duration-300 group-hover:bg-blue-400 group-hover:scale-110"
                                        style={{ transitionDelay: `${i * 30}ms` }}
                                    />
                                ))}
                            </div>
                        </button>

                        {/* Logo */}
                        <div className="flex-1 flex justify-center lg:flex-none">
                            <div className="relative group cursor-pointer">
                                <img src="https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67f3e097ecf8211558479251_logo-ocealis-1.png" alt="" className='w-40 h-8' />
                                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-500"></div>
                            </div>
                        </div>


                        {/* Action Buttons */}
                        <div className="flex items-center space-x-3">

                            <button className="relative p-2.5 rounded-xl hover:bg-slate-700/50 transition-all duration-200 group">
                                <ShoppingCart className="w-5 h-5 text-white/80 group-hover:text-white group-hover:scale-110 transition-all duration-200" />
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                                    2
                                </span>
                            </button>
                            <Link to='/reserve'>
                                <button
                                    className="relative font-medium text-white transition-all duration-300 pb-1
    after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:h-[2px]
    after:w-0 after:bg-white after:transition-all after:duration-300 after:rounded-full
    hover:after:w-full hover:after:bg-sky-400"
                                >
                                    Reserve
                                </button>

                            </Link>
                            <Link to='/book'>
                                <button
                                    className="relative font-medium text-white transition-all duration-300 pb-1
    after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:h-[2px]
    after:w-0 after:bg-white after:transition-all after:duration-300 after:rounded-full
    hover:after:w-full hover:after:bg-sky-400"
                                >
                                    Book Now
                                </button>

                            </Link>

                        </div>
                    </div>
                </div>
            </header>

        </>
    );
};

export default NavbarHeader;