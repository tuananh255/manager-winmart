import { Link, useLocation, useNavigate } from 'react-router-dom'
import {useClerk, useUser,UserButton} from '@clerk/clerk-react'
import { FaSearch,FaAlignJustify,FaRegWindowClose } from 'react-icons/fa';
import { useEffect, useState } from 'react';

const BookIcon=()=>{
    <svg className="w-4 h-4 text-gray-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" >
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 10h16M8 14h8m-4-7V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
    </svg>
}
export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    const [open, setOpen] = useState(false)
    const {openSignIn} = useClerk()
    const {user} = useUser()
    const navigate = useNavigate()
    const location = useLocation()
    console.log(user)

 useEffect(() => {
    if (location.pathname !== "/") {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location]);
    return (
        <div className="bg-red-600">
            <div className="container mx-auto">
                <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300  
                relative transition-all text-white">
                    <Link to='/'>
                        <img className='bg-white' src="https://datax-talent.basecdn.net/winmart/dept/winmart+.png" alt="logo" width={157} height={40}/>
                    </Link>
                    {/* Desktop Menu */}
                    <div className="hidden sm:flex items-center gap-8">
                        <Link to="/">TRANG CHỦ</Link>
                        <Link to="/san-pham">SẢN PHẨM</Link>
                        <Link to="/gioi-thieu">GIỚI THIỆU</Link>
                        <Link to="/tin-tuc">TIN TỨC</Link>
                        <Link to="/lien-he">LIÊN HỆ</Link>

                        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
                            <input className=" text-white py-1.5 w-full bg-transparent outline-none placeholder-white" 
                            type="text" placeholder="Search products" />
                            <svg className='' width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.836 10.615 15 14.695" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                                <path clip-rule="evenodd" d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </div>

                        <div className="relative cursor-pointer">
                            <Link to={'/gio-hang'}>
                                <svg width="18" height="18" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" 
                                    stroke="white" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                <button className="absolute -top-2 -right-3 text-xs text-black bg-white w-[18px] h-[18px] rounded-full">3</button>
                            </Link>
                        </div>

                        <div className="hidden md:flex items-center gap-4">
                    {
                        user ? 
                            (<UserButton>
                                <UserButton.MenuItems>
                                    <UserButton.Action label="Lịch sử đặt hàng" labelIcon={<BookIcon/>} 
                                    onClick={()=>navigate('/lich-su-dat-hang')}></UserButton.Action>
                                </UserButton.MenuItems>
                            </UserButton>) 
                        : (
                            <button onClick={openSignIn} className={`px-8 py-2.5 rounded-full cursor-pointer ml-4 transition-all duration-500 ${isScrolled ? "text-white bg-black" : "bg-white text-black"}`}>
                                Login
                            </button>
                        )
                    }
                    
                </div>
                    </div>

                    <button onClick={() => open ? setOpen(false) : setOpen(true)} aria-label="Menu" className="sm:hidden">
                        {/* Menu Icon SVG */}
                        <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="21" height="1.5" rx=".75" fill="#426287" />
                            <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
                            <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
                        </svg>
                    </button>

                    {/* Mobile Menu */}
                    <div className={`${open ? 'flex' : 'hidden'} absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden`}>
                        <Link to="/" className="block">TRANG CHỦ</Link>
                        <Link to="/san-pham" className="block">SẢN PHẨM</Link>
                        <Link to="/gioi-thieu" className="block">GIỚI THIỆU</Link>
                        <Link to="/tin-tuc" className="block">TIN TỨC</Link>
                        <Link to="/lien-he" className="block">LIÊN HỆ</Link>
                        {!user  &&<button className="cursor-pointer px-6 py-2 mt-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm">
                            Login
                        </button>}
                    </div>

                </nav>
            </div>
        </div>
  )
}
