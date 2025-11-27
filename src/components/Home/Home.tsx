import Carousel from "../carousel/Carousel"
import Footer from "../Footer/Footer"
import Navbar from "../Navbar/Navbar"
import HomePart1 from "./HomePart1"
import HomePart2 from "./HomePart2"
import HomePart3 from "./HomePart3"
import HomePart4 from "./HomePart4"
import HomePart5 from "./HomePart5"
import HomePart6 from "./HomePart6"
import ViewAll from "./ViewAll"

const Home = () => {
  return (
    <div className="overflow-x-hidden overflow-y-hidden">
      <div className="relative" style={{ isolation: 'isolate' }}>
        <Navbar />
         <Carousel />
      </div>
      
      <div className="relative">
        <HomePart1 />
        <HomePart2 />
        <ViewAll />
        <HomePart3 />
        <HomePart4 />
         <HomePart5 />
      </div>
     <div className="relative" style={{ isolation: 'isolate', transform: 'translateZ(0)' }}>
        <HomePart6 />
      </div>
      <Footer/> 
    </div>
  );
};

export default Home;

