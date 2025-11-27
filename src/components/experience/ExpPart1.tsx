import ImageSlider from "./ImageSlider";


const ExpPart1: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0b1732] p-5 text-white text-center">
      <div className="max-w-3xl"> {/* Adjust max-width as needed */}
        <h1 className="font-serif text-4xl leading-tight font-bold sm:text-5xl md:text-6xl lg:text-7xl">
          Endless Adventures, Unforgettable Moments
        </h1>
      </div>
      <ImageSlider/>
    </div>
  );
};

export default ExpPart1;