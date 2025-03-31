import React, {useState} from 'react'
import Home from '../pages/Home'
import Profile from '../pages/Profile'
import AboutUs from '../pages/AboutUs'
import Login from '../pages/Login'
import Register from '../pages/Register'

function Nav() {

    const[isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen) // !false = true
    }


  return (
    <nav className='shadow-md fixed flex-col w-full p-4' style={{backgroundColor : "#0f172a", zIndex: "1", display: "flex"}}>
        <div className="flex items-center justify-between" style={{ fontFamily : "Poppins, sans-serif"}}>
           <div className="font-bold w-52 hover:scale-105 drop-shadow-md transition-all"  style={{fontSize : "32px"}}>
                <a href="/" style={{color : "#ffffff"}}>Dress</a>
                <a href="/" style={{color : "#8b5cf6"}}>Sense</a>
            </div>

           <div className="flex items-center justify-between space-x-0 px-4">
                <ul className='hidden lg:flex space-x-12' style={{color : "#8b5cf6"}}>
                            <li className="p-2 hover:bg-[#8b5cf6] hover:text-[#252B3E] rounded-lg transition-all cursor-pointer text-xl">
                                <a href="../Profile">Profile</a></li>
                            <li className="p-2 hover:bg-[#8b5cf6] hover:text-[#252B3E] rounded-lg transition-all cursor-pointer text-xl">
                                <a href="../AboutUs">About us</a></li>
                            <li className="p-2 hover:bg-[#8b5cf6] hover:text-[#252B3E] rounded-lg transition-all cursor-pointer text-xl">
                                <a href="#">Contact</a></li>
                            <li className="p-2 hover:bg-white rounded-lg transition-all cursor-pointer text-xl 
                            font-bold bg-slate-300 text-[#252B3E] border">
                                <a href="../Login">Login</a></li>
                            <li className="p-2 hover:bg-slate-600 rounded-lg transition-all cursor-pointer text-xl 
                            font-bold opacity- border text-[#fff]">
                                <a href="../Register">Register</a></li>
                </ul>

                {/* Toggle Menu Button*/}
                <div>
                    <button id='menu-toggle' className='text-white lg:hidden hover:scale-110' onClick={toggleMenu} style={{color : "#DFC209"}}>
                        <svg 
                            fill='none' 
                            stroke='currentColor' 
                            stroke-linecap='round' 
                            stroke-linejoin='round' 
                            stroke-width='2'
                            viewBox='0 0 24 16'
                            className='w-8 h-8'
                        >
                            <path d='M4 6h16M4 12h16M4 18h16'></path>

                        </svg>
                    </button>
                </div>
            </div>
        </div>

        {/* Mobile Menu*/}
        {isMenuOpen ? (
            <ul className='fixed top-[8%] left-0 w-full flex:h bg-[#252B3E] shadow-lg flex-col:items-center lg:hidden space-y-8 p-10 px-[18%] 
             items-center text-center transition-all' style={{fontSize : "24px",fontFamily : "Poppins, sans-serif", color : "#DFC209", zIndex: "-1"}}>

                <li className="hover:bg-[#DFC209] hover:rounded-lg hover:text-[#252B3E] hover:scale-105 hover:cursor-pointer text-xl
                drop-shadow-md px-[29%] transition-all"><a href="#" className="place-items-center">Profile</a></li>
                <li className="hover:bg-[#DFC209] hover:rounded-lg hover:text-[#252B3E] hover:scale-105 hover:cursor-pointer text-xl
                drop-shadow-md px-[29%] transition-all"><a href="#" >About Us</a></li>
                <li className="hover:bg-[#DFC209] hover:rounded-lg hover:text-[#252B3E] hover:scale-105 hover:cursor-pointer text-xl
                drop-shadow-md px-[29%] transition-all"><a href="#" >Contact</a></li>
                <li className="hover:bg-slate-900 hover:rounded-lg hover:text-[#DFC209] hover:scale-105 hover:cursor-pointer text-xl
                drop-shadow-md px-[29%] transition-all font-bold bg-[#DFC209] text-[#252B3E] rounded-lg"><a href="#" >Sign Up</a></li>
                <li className="hover:bg-slate-900 hover:rounded-lg hover:text-[#DFC209] hover:scale-105 hover:cursor-pointer text-xl
                drop-shadow-md px-[29%] transition-all font-bold bg-[#DFC209] text-[#252B3E] rounded-lg"><a href="#" >Login</a></li>

            </ul>
        ) : null}
    </nav>
  )
}

export default Nav;