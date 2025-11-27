import NavbarHeader from "./NavbarHeader"
import NavMenu from "./Navmenu"

const Navbar = () => {
  return (
    <div className="absolute top-0 left-0 w-full z-20 bg-[#0b173268] "
    >
      <NavbarHeader/>
      <NavMenu/>
    </div>
  )
}
export default Navbar
