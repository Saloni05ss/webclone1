import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import GalleryHeader from './GalleryHeader';
import Navbar_copy from '../Navbar/Navbar_copy';
import Footer from '../Footer/Footer';

const Gallery: React.FC = () => {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    const photos = [
        {
            id: 1,
            src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
            alt: "Tropical paradise beach",
            title: "Tropical Paradise",
            category: "Nature"
        },
        {
            id: 2,
            src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
            alt: "Modern architecture",
            title: "Modern Architecture",
            category: "Architecture"
        },
        {
            id: 3,
            src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop",
            alt: "Luxury spa interior",
            title: "Spa Sanctuary",
            category: "Interior"
        },
        {
            id: 4,
            src: "https://images.unsplash.com/photo-1418489098061-ce87b5dc3aee?w=800&h=600&fit=crop",
            alt: "Mountain landscape",
            title: "Mountain Vista",
            category: "Nature"
        },
        {
            id: 5,
            src: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=800&h=600&fit=crop",
            alt: "City skyline at night",
            title: "Urban Lights",
            category: "Architecture"
        },
        {
            id: 6,
            src: "https://images.unsplash.com/photo-1551216042-d6dcbe8b7be2?w=800&h=600&fit=crop",
            alt: "Desert dunes",
            title: "Golden Dunes",
            category: "Nature"
        },
        {
            id: 7,
            src: "https://images.unsplash.com/photo-1542652694-40abf526446e?w=800&h=600&fit=crop",
            alt: "Forest pathway",
            title: "Forest Path",
            category: "Nature"
        },
        {
            id: 8,
            src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop",
            alt: "Minimalist interior",
            title: "Minimal Space",
            category: "Interior"
        },
        {
            id: 9,
            src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?w=800&h=600&fit=crop",
            alt: "Coffee shop interior",
            title: "Coffee Culture",
            category: "Interior"
        },
        {
            id: 10,
            src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop",
            alt: "Serene lake with mountains",
            title: "Mirror Lake",
            category: "Nature"
        },
        {
            id: 11,
            src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
            alt: "Futuristic building design",
            title: "Future Form",
            category: "Architecture"
        },
        {
            id: 12,
            src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
            alt: "Elegant dining room",
            title: "Fine Dining",
            category: "Interior"
        },
        {
            id: 13,
            src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
            alt: "Misty forest morning",
            title: "Mystic Woods",
            category: "Nature"
        },
        {
            id: 14,
            src: "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=800&h=600&fit=crop",
            alt: "Glass skyscraper reflection",
            title: "Glass Dreams",
            category: "Architecture"
        },
        {
            id: 15,
            src: "https://images.unsplash.com/photo-1586227740560-8cf2732c1531?w=800&h=600&fit=crop",
            alt: "Modern bedroom design",
            title: "Rest Haven",
            category: "Interior"
        },
        {
            id: 16,
            src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&h=600&fit=crop",
            alt: "Autumn forest colors",
            title: "Autumn Glory",
            category: "Nature"
        },
        {
            id: 17,
            src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
            alt: "Spiral staircase architecture",
            title: "Spiral Dreams",
            category: "Architecture"
        },
        {
            id: 18,
            src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop",
            alt: "Cozy library corner",
            title: "Reading Nook",
            category: "Interior"
        },
        {
            id: 19,
            src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=entropy",
            alt: "Ocean waves crashing",
            title: "Ocean Power",
            category: "Nature"
        },
        {
            id: 20,
            src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
            alt: "Urban skyline panorama",
            title: "City Horizon",
            category: "Architecture"
        },
        {
            id: 21,
            src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
            alt: "Luxury kitchen design",
            title: "Culinary Space",
            category: "Interior"
        },
        {
            id: 22,
            src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=faces",
            alt: "Sunset over hills",
            title: "Golden Hour",
            category: "Nature"
        },
        {
            id: 23,
            src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
            alt: "Modern home exterior",
            title: "Contemporary Living",
            category: "Architecture"
        },
        {
            id: 24,
            src: "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800&h=600&fit=crop",
            alt: "Zen meditation space",
            title: "Inner Peace",
            category: "Interior"
        }
    ];

    const openLightbox = (index: number) => {
        setSelectedImage(index);
        setIsLightboxOpen(true);
    };

    const closeLightbox = () => {
        setIsLightboxOpen(false);
        setSelectedImage(null);
    };

    const goToPrevious = () => {
        if (selectedImage !== null) {
            setSelectedImage(selectedImage === 0 ? photos.length - 1 : selectedImage - 1);
        }
    };

    const goToNext = () => {
        if (selectedImage !== null) {
            setSelectedImage(selectedImage === photos.length - 1 ? 0 : selectedImage + 1);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') goToPrevious();
        if (e.key === 'ArrowRight') goToNext();
    };

    return (
        <>
        <Navbar_copy/>
            <GalleryHeader />
            <div className="min-h-screen bg-stone-200 py-16 px-4 sm:px-6 lg:px-8">

                {/* Gallery Grid */}
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {photos.map((photo, index) => (
                            <div
                                key={photo.id}
                                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
                                onClick={() => openLightbox(index)}
                            >
                                {/* Image */}
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <img
                                        src={photo.src}
                                        alt={photo.alt}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="absolute bottom-4 left-4 right-4">
                                            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium mb-2">
                                                {photo.category}
                                            </span>
                                            <h3 className="text-white text-lg font-medium">
                                                {photo.title}
                                            </h3>
                                        </div>

                                        {/* Zoom icon */}
                                        <div className="absolute top-4 right-4">
                                            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                                <ZoomIn className="w-5 h-5 text-white" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                

                {/* Lightbox */}
                {isLightboxOpen && selectedImage !== null && (
                    <div
                        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                        onClick={closeLightbox}
                        onKeyDown={handleKeyDown}
                        tabIndex={0}
                    >
                        {/* Close button */}
                        <button
                            onClick={closeLightbox}
                            className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-200 z-10"
                        >
                            <X className="w-6 h-6 text-white" />
                        </button>

                        {/* Navigation buttons */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goToPrevious();
                            }}
                            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-200 z-10"
                        >
                            <ChevronLeft className="w-6 h-6 text-white" />
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goToNext();
                            }}
                            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-200 z-10"
                        >
                            <ChevronRight className="w-6 h-6 text-white" />
                        </button>

                        {/* Image */}
                        <div className="max-w-5xl max-h-[90vh] relative" onClick={(e) => e.stopPropagation()}>
                            <img
                                src={photos[selectedImage].src}
                                alt={photos[selectedImage].alt}
                                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                            />

                            {/* Image info */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                                <div className="text-white">
                                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-2">
                                        {photos[selectedImage].category}
                                    </span>
                                    <h3 className="text-xl font-semibold">
                                        {photos[selectedImage].title}
                                    </h3>
                                    <p className="text-white/80 text-sm mt-1">
                                        {selectedImage + 1} of {photos.length}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <Footer/>
        </>
    );
};

export default Gallery;