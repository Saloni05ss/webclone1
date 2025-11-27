
import { Users, Home, Bed } from 'lucide-react';
import { Link } from 'react-router-dom';

const properties = [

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

const Stay = () => {
  return (
    <div className=" bg-stone-200 py-10 space-y-24">
      <div className="flex items-center justify-center space-x-4 p-4">
        {/* Left Lines */}
        <div className="hidden md:flex flex-col justify-center items-end space-y-1">
          <div className="h-0.5 w-10 bg-gray-400"></div>
          <div className="h-0.5 w-6 bg-gray-400"></div>
          <div className="h-0.5 w-4 bg-gray-400"></div>
        </div>

        {/* Heading */}
        <h3 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif leading-tight tracking-tighter text-center bg-gradient-to-r from-sky-400 to-sky-900 text-transparent bg-clip-text">
          ACCOMMODATIONS
        </h3>

        {/* Right Lines */}
        <div className="hidden md:flex flex-col justify-center items-start space-y-1">
          <div className="h-0.5 w-4 bg-gray-400"></div>
          <div className="h-0.5 w-6 bg-gray-400"></div>
          <div className="h-0.5 w-10 bg-gray-400"></div>
        </div>
      </div>

      {properties.map((property) => (
        <div key={property.id} className="bg-stone-200 flex items-center justify-center p-4">
          <div className="max-w-7xl w-full relative">
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <div
                className="h-150 w-full bg-cover bg-center relative"
                style={{ backgroundImage: `url(${property.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
            </div>

            {/* Property Details Card */}
            <div className="relative sm:absolute sm:-bottom-16 md:-bottom-20 lg:-bottom-20 sm:-left-4 md:-left-8 lg:-left-10 sm:right-4 md:right-6 lg:right-8 bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 z-20 transform transition-all duration-700 mt-4 sm:mt-0 lg:mr-150 md:mr-70 mr-0">
              {/* Property Name and Type */}
              <div className="mb-4">
                <div className="text-sm font-medium tracking-widest uppercase text-blue-500 mb-1">
                  {property.type}
                </div>
                <h3 className="text-3xl font-light text-gray-800 font-serif">
                  {property.name}
                </h3>
                <h3 className="text-slate-600 text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-md  font-bold  p-2">
                  {property.description}
                </h3>
              </div>

              {/* Property Details and Book Button */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-8">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Users className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">{property.people} people</span>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-600">
                    <Home className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">{property.sqft.toLocaleString()} sq. ft</span>
                  </div>

                  <div className="flex items-center space-x-2 text-gray-600">
                    <Bed className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">{property.beds} bed{property.beds > 1 ? 's' : ''}</span>
                  </div>
                </div>


                <Link to='/book'>
                  <div className="bg-[#001f3f] flex items-center justify-center">
                    <button className="text-white px-8 py-4 border border-white  text-lg">
                      Book now
                    </button>
                  </div>

                </Link>

              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stay;
