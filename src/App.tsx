import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./components/Home/Home"
import About from "./components/About/About"
import Location from "./components/Location/Location"
//import Stay from "./components/Stay/Stay"
import Stay1 from "./components/Stay/Stay1"
import Exp from "./components/experience/Exp"
import Offer from "./components/Offers/Offer"
import Gallery from "./components/Gallery/Gallery"
import Book from "./components/Book/Book"
import ScrollTop from "./components/ScrollTop"

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <ScrollTop/>
      <Routes>

        <Route path='/' element={<Home/>}/>
         <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/location' element={<Location/>}/>
        <Route path='/stay' element={<Stay1/>}/>
        <Route path='/experience' element={<Exp/>}/>
        <Route path='/offers' element={<Offer/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
        <Route path='/book' element={<Book/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
