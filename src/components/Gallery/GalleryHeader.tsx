const GalleryHeader = () => {
  return (
    <div className="bg-[#0b1732] py-16">
      <div className="max-w-7xl mx-auto mb-16">
        <div className="text-center font-serif">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Photo Gallery
          </h1>
          <p className="text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed">
            Discover a curated collection of stunning visuals from around the world
          </p>
          <div className="mt-8 h-px bg-gradient-to-r from-transparent via-stone-400 to-transparent"></div>
        </div>
      </div>
    </div>
  );
};

export default GalleryHeader;
