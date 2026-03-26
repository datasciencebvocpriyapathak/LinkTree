"use client"
import {useState} from 'react'
import Link from 'next/link'
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname()
    const showNavbar = ["/", "/generate"].includes(pathname)
  const [menuOpen, setMenuOpen] = useState(false);
  return (<>{showNavbar && (<nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-bold text-black">
          Linktree*
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li><Link href="/">Products</Link></li>
          <li><Link href="/">Templates</Link></li>
          <li><Link href="/">Marketplace</Link></li>
          <li><Link href="/">Learn</Link></li>
          <li><Link href="/">Pricing</Link></li>
        </ul>

        {/* Buttons */}
        <div className="hidden md:flex gap-3">
          <button className="px-4 py-2  bg-black text-white border rounded-lg">
            Log in
          </button>
          <button className="px-4 py-2 bg-black text-white rounded-full">
            Sign up free
          </button> 
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className='text-black font-bold text-2xl'>
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4">
          <ul className="flex flex-col gap-4 text-gray-700 font-medium">
            <li><Link href="#">Products</Link></li>
            <li><Link href="#">Templates</Link></li>
            <li><Link href="#">Marketplace</Link></li>
            <li><Link href="#">Learn</Link></li>
            <li><Link href="#">Pricing</Link></li>
          </ul>

          <div className="flex flex-col gap-3 mt-4">
            <button className="px-4 py-2 border rounded-lg">
              Log in
            </button>
            <button className="px-4 py-2 bg-black text-white rounded-full">
              Sign up free
            </button>
          </div>
        </div>
      )}
    </nav>)}
    </>
  );
}
export default Navbar;
