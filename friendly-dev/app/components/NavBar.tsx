import {NavLink} from "react-router"
import { FaLaptopCode, FaTimes, FaBars } from "react-icons/fa"
import { useState } from "react"


const NavBar = ()=> {
    const base = "transition hover:text-blue-400"
    const active = "text-blue-500 font-bold"
    const [menuOpen, setMenuOpen] = useState(false)

    return <>
        <nav className="bg-gray-800 border-b border-gray-700 shadow-md">
            <div className="px-6 py-4 max-w-6xl flex justify-between items-center">
                <NavLink to='/' className="flex items-center gap-2 text-lg font-bold text-blue-300">
                    <FaLaptopCode className="text-blue-400 text-xl" />
                    <span>The Friendly Developer</span> 
                </NavLink>
                
                <div className="md:flex items-center hidden">
                    <div className="space-x-4 text-sm text-gray-300">
                        <NavLink className={({isActive})=> isActive ? active: base} to='/'>Home</NavLink>
                        <NavLink className={({isActive})=> isActive ? active: base} to='/projects'>Projects</NavLink>
                        <NavLink className={({isActive})=> isActive ? active: base} to='/blogs'>Blog</NavLink>
                        <NavLink className={({isActive})=> isActive ? active: base} to='/about'>About</NavLink>
                        <NavLink className={({isActive})=> isActive ? active: base} to='/contact'>Contact</NavLink>
                    </div>
                </div>
                <div className="md:hidden">
                    <button onClick={()=> setMenuOpen(!menuOpen)}>
                        { menuOpen ? <FaTimes />: <FaBars /> }
                    </button>
                </div>
            </div>
        </nav>
    </>
}

export default NavBar