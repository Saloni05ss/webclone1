
const images = [
  'https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67fd1fa1b9d0c9b2b9e7a948_15735.webp',
  'https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67fd1fa1b9d0c9b2b9e7a948_15735.webp',
  'https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67fd1fa1b9d0c9b2b9e7a948_15735.webp',
  'https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67fd1fa1b9d0c9b2b9e7a948_15735.webp',
  'https://cdn.prod.website-files.com/67eaa2d9c202da8c1b6180c4/67fd1fa1b9d0c9b2b9e7a948_15735.webp',
];

const ImageSlider = () => {
  // Duplicate images for seamless loop
  const imageSet = [...images, ...images];

  return (
    <div className="slider-container2 m-2 bg-[#0b1732]">
      <div className="slider-track bg-[#0b1732]">
        {imageSet.map((img, index) => (
          <img key={index} src={img} alt={`img-${index}`} className="slide-img2 " />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;