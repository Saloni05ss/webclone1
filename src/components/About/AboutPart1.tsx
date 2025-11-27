import { useEffect, useState } from "react";

const AboutPart1 = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const getTransform = (factorX: number, factorY: number) => {
    return {
      transform: `translate(${mousePos.x * factorX}px, ${mousePos.y * factorY}px)`,
    };
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-stone-200 ">
      {/* Centered Text */}
      <div className="absolute inset-0 flex pt-30 justify-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-slate-800 leading-tight mb-6 md:mb-8">About us – the soul <br />behind the shell</h1>
      </div>

      {/* Moving Images */}
      <img
        src="https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67f3ec3c8aeab37010bbddb4_hisham-haroon-URpNueebihw-unsplash-p-2000.webp"
        className="absolute top-20 lg:left-10 left-5 transition-transform duration-100 ease-linear w-30 h-30 rounded-full"
        style={getTransform(0.05, 0.05)}
        alt="img1"
      />
      <img
        src="https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67f3ec3c8aeab37010bbddb4_hisham-haroon-URpNueebihw-unsplash-p-2000.webp"
        className="absolute top-1/3 left-1/3 transition-transform duration-100 ease-linear w-100 h-100 rounded-full"
        style={getTransform(0.07, 0.07)}
        alt="img2"
      />
      <img
        src="https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67f3ec3c8aeab37010bbddb4_hisham-haroon-URpNueebihw-unsplash-p-2000.webp"
        className="absolute bottom-10 right-20 transition-transform duration-100 ease-linear w-60 h-60 rounded-full"
        style={getTransform(0.05, 0.05)}
        alt="img3"
      />
    </div>
  );
};

export default AboutPart1;

