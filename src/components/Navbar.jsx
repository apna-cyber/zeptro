import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import { MapPin } from 'lucide-react'
import { HiMenuAlt3 } from "react-icons/hi";
import { HiMenuAlt1 } from "react-icons/hi";
import { CgClose } from 'react-icons/cg';
import { FaCaretDown } from 'react-icons/fa'
import { IoCartOutline } from 'react-icons/io5';
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import ResponsiveMenu from './ResponsiveMenu';

const Navbar = ({ location, getLocation, openDropdown, setOpenDropdown }) => {
    const [openNav, setOpenNav] =useState();
    const { cartItem } = useCart();


    const toggleDropdown = () => {
        setOpenDropdown(!openDropdown);
    }

    return (
        <div className='bg-white py-3 shadow-2xl px-4 md:px-0'>
            <div className='max-w-6xl mx-auto flex justify-between items-center  '>
                {/*for logo section*/}
                <div className='flex gap-7 items-center'>
                    <Link to={'/'} ><h1 className='font-bold text-3xl'><span className='text-red-500 font-serif'>z</span>eptro</h1></Link>
                    <div className=' md:flex gap-1 cursor-pointer items-center text-grey-700 hidden'>
                        <MapPin className="text-red-500" />
                        <span className='font-semibold'>{location ? <div className='-space-y-2'>
                            <p>{location.county}</p>
                            <p>{location.state}</p>
                        </div> : 'Add address'}</span>
                        <FaCaretDown onClick={toggleDropdown} />
                    </div>
                    {openDropdown ? <div className='w-[250px] h-max shadow-2xl bg-white z-50 fixed top-16 left-60 border-2 p-5 border-grey-200 rounded-md'>
                        <h1 className='text-xl font-semibold mb-4 flex justify-between '>change location <span onClick={toggleDropdown} className='cursor-pointer' ><CgClose /></span></h1>
                        <button onClick={getLocation} className='bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer'>detect my location</button>
                    </div> : null}
                </div>

                {/* for menu selection */}
                <nav className='flex gap-7 items-center'>
                    <ul className='md:flex text-xl items-center gap-7 font-semibold hidden'>
                        <NavLink to={'/'} className={({ isActive }) => `${isActive ? 'border-b-2 border-red-500 transition-all' : 'text-black'}`}><li>Home</li></NavLink>
                        <NavLink to={'/products'} className={({ isActive }) => `${isActive ? 'border-b-2  border-red-500 transition-all' : 'text-black'}`}><li>Products</li></NavLink>
                        <NavLink to={'/about'} className={({ isActive }) => `${isActive ? 'border-b-2 border-red-500 transition-all' : 'text-black'}`}><li>About</li></NavLink>
                        <NavLink to={'/contact'} className={({ isActive }) => `${isActive ? 'border-b-2 border-red-500 transition-all' : 'text-black'}`}><li>Contact</li></NavLink>
                    </ul>
                    <Link to={'/cart'} className='relative'>
                        <IoCartOutline className='h-7 w-7' />
                        <span className='bg-red-500 text-white px-2 rounded-full absolute -top-3 -right-3 '>{cartItem.length}</span>
                    </Link>
                    <div className='hidden md:block'>
                        <SignedOut>
                            <SignInButton className='bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer' />
                        </SignedOut>
                        <SignedIn>
                            <UserButton />
                        </SignedIn>
                    </div>
                    {
                        openNav ? <HiMenuAlt3 onClick={()=>setOpenNav(false)} className='h-7 w-7 md:hidden' /> : <HiMenuAlt1 onClick={()=>setOpenNav(true)} className='h-7 w-7 md:hidden'/>
                    }
                </nav>
            </div>
            <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav} />
        </div>

    )
}

export default Navbar

