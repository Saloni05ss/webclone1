

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FooterLink {
    label: string;
    to: string;
    icon?: React.ReactNode;
}


const Footer: React.FC = () => {
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);

    const pagesLinks: FooterLink[] = [
        { label: "Home", to: "/home" },
        { label: "About", to: "/about" },
        { label: "Stay", to: "/stay" },
    ];

    const otherPagesLinks: FooterLink[] = [
        { label: "Experience", to: "/experience" },
        { label: "Offers", to: "/offers" },
        { label: "Gallery", to: "/gallery" },
    ];

    const socialLinks = [
        { icon: <Facebook size={20} />, to: "https://facebook.com", label: "Facebook" },
        { icon: <Instagram size={20} />, to: "https://instagram.com", label: "Instagram" },
        { icon: <Youtube size={20} />, to: "https://youtube.com", label: "Youtube" },
    ];

    return (
        <footer className="bg-[#0b102c] text-white py-16">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
                    {/* Logo / Title */}
                    <div className="relative group cursor-pointer">
                        <img src="https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67f3e097ecf8211558479251_logo-ocealis-1.png" alt="" className='w-40 h-8 m-3' />
                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-500"></div>
                    </div>

                    {/* Info Section */}
                    <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-8">

                        {/* Location (clickable) */}
                        <div className="flex items-center space-x-2 text-sm text-gray-300 cursor-pointer">
                            <MapPin size={16} />
                            <a href="/location" className="hover:underline">
                                Ocealis Resort, 456 Sunset Lagoon Road, Phuket 83100 - Thailand
                            </a>
                        </div>

                        {/* Phone */}
                        <div className="flex items-center space-x-2 text-sm text-gray-300">
                            <Phone size={16} />
                            <a href="tel:7655825323" className="hover:underline">
                                7655825323
                            </a>
                        </div>

                        {/* Email */}
                        <div className="flex items-center space-x-2 text-sm text-gray-300">
                            <Mail size={16} />
                            <a href="mailto:info@ocealisresort.com" className="hover:underline">
                                info@ocealisresort.com
                            </a>
                        </div>

                        {/* Book a room button */}
                        <Link to='/book'>
                            <div className="bg-[#001f3f] flex items-center justify-center">
                                <button className="text-white px-8 py-4 border border-white rounded-md text-lg">
                                    Book a room
                                </button>
                            </div>

                        </Link>

                    </div>
                </div>


                {/* Main Footer Content - Links */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-12 mb-12 ml-20">
                    {/* Pages Section */}
                    <div>
                        <h3 className="text-gray-400 text-sm font-semibold mb-6 uppercase">Pages</h3>
                        {/* Increased gap-x and gap-y */}
                        <div className="grid grid-cols-3 gap-x-8 gap-y-4">
                            {pagesLinks.map((link, index) => (
                                <Link
                                    key={index}
                                    to={link.to}
                                    // Added 'relative' for underline positioning
                                    className="relative flex items-center group text-white text-lg hover:text-gray-300 transition-colors duration-200 whitespace-nowrap"
                                    onMouseEnter={() => setHoveredLink(link.label)}
                                    onMouseLeave={() => setHoveredLink(null)}
                                >
                                    {/* Link text wrapped in span */}
                                    <span>{link.label}</span>
                                    {/* Sky blue underline on hover */}
                                    <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-sky-400 group-hover:w-full transition-all duration-300"></span>
                                    {/* Chevron icon */}
                                    <ChevronRight size={16} className={`ml-2 transition-all duration-200 ${hoveredLink === link.label ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Other Pages Section */}
                    <div>
                        <h3 className="text-gray-400 text-sm font-semibold mb-6 uppercase">Other Pages</h3>
                        {/* Increased gap-x and gap-y */}
                        <div className="grid grid-cols-3 gap-x-6 gap-y-4">
                            {otherPagesLinks.map((link, index) => (
                                <Link
                                    key={index}
                                    to={link.to}
                                    // Added 'relative' for underline positioning
                                    className="relative flex items-center group text-white text-lg hover:text-gray-300 transition-colors duration-200 whitespace-nowrap"
                                    onMouseEnter={() => setHoveredLink(link.label)}
                                    onMouseLeave={() => setHoveredLink(null)}
                                >
                                    {/* Link text wrapped in span */}
                                    <span>{link.label}</span>
                                    {/* Sky blue underline on hover */}
                                    <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-sky-400 group-hover:w-full transition-all duration-300"></span>
                                    {/* Chevron icon */}
                                    <ChevronRight size={16} className={`ml-2 transition-all duration-200 ${hoveredLink === link.label ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Social Section */}
                    <div>
                        <h3 className="text-gray-400 text-sm font-semibold mb-6 uppercase">Social</h3>
                        <div className="flex space-x-4">
                            {socialLinks.map((social, index) => (
                                <Link
                                    key={index}
                                    to={social.to}
                                    aria-label={social.label}
                                    className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors duration-200"
                                >
                                    {social.icon}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                    <div className="mb-4 md:mb-0 flex items-center space-x-2">
                        <span>© 2025 Ocealis</span>
                        <span className="text-gray-500">•</span>
                        <span>Powered by Webflow</span>
                    </div>
                    <div className="flex items-center">
                        <span className="text-3xl font-bold">OCEALIS</span>
                        <span className="ml-2 text-lg">RESORT</span>
                    </div>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/instructions" className="hover:text-white transition-colors duration-200">Instructions</Link>
                        <Link to="/style-guide" className="hover:text-white transition-colors duration-200">Style guide</Link>
                        <Link to="/licenses" className="hover:text-white transition-colors duration-200">Licenses</Link>
                        <Link to="/changelog" className="hover:text-white transition-colors duration-200">Changelog</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;