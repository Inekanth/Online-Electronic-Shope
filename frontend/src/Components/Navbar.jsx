import React from 'react'
import { Link } from 'react-router-dom';
import Logo from '../assets/Logo.jpg';

const Navbar = () => {

    const link = [
    {
    title: "Home",
    link: "/",
  },

  {
    title: "Services",
    link: "/Services",
  },
  {
    title: "Cart",
    link: "/cart",
  },
  {
    title: "Contact",
    link: "/Contact",
  },
    {
    title: "About",
    link: "/About",
  },
]

  return (
    <div className="flex items-center justify-between px-8 py-5 bg-white text-blue-700 shadow-md">
      <Link to = "/" className='flex items-center' >
        <img
        className='w-10 h-10'
        src={Logo} alt="logo" />
        <h1 className="text-2xl font-bold">ElectroWorld</h1>
      </Link>
      
      <nav className="flex space-x-6 text-ml font-medium"> 
        <div className='hidden md:flex gap-4'> {link.map((items,i)=>(<Link to={items.link} className='hover:text-black transition-all duration-300' key={i}> {items.title} </Link>))} </div>
        <Link to = "/Login" className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">Login</Link>
        <Link to = "/SignUp" className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">Sign Up</Link>
      </nav>
    </div>

  )
}

export default Navbar