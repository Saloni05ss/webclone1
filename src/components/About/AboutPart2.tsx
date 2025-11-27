// src/components/AboutPart2.tsx
import React from 'react';
import ImageSlider from './ImageSlider';

const AboutPart2: React.FC = () => {
  return (
    <div className='bg-[#0b1732] text-white py-16 px-8'>
      <section className=" md:px-24 flex flex-col md:flex-row items-start md:items-center m-5 ">
        {/* Left Section: Our History Title */}
        <div className="md:w-1/3 mb-8 md:mb-0">
          <h1 className="font-serif text-5xl md:text-6xl tracking-wide leading-tight">
            Our history
          </h1>
        </div>

        {/* Right Section: Content */}
        <div className="md:w-2/3 md:pl-16">
          <p className="text-lg mb-6 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            varius enim in eros elementum tristique. Duis cursus, mi quis viverra
            ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
          </p>
          <p className="text-lg mb-8 leading-relaxed">
            Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut
            commodo diam libero vitae erat. Aenean faucibus nibh et justo
            cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique
            posuere.
          </p>
          <p className="text-2xl font-semibold mb-10">
            The Ocealis Team
          </p>
        </div>
      </section>
     <ImageSlider/>
    </div >
  );
};

export default AboutPart2;