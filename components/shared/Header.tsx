'use client'

import Link from "next/link"
import { Search, Heart, ShoppingCart, User } from "lucide-react"
import { navLinks } from "@/constant"

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="layout gap-40 flex items-end justify-end px-20 py-6">
        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-16 w-[430px] h-[24px] text-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-black font-medium hover:text-gray-600 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        
        {/* Right Icons */}
        <div className="flex items-center gap-11 w-[247px] h-[28px] text-lg">
          <Link href="/account">
            <img
              src="/svg/user.svg"
              alt="User Icon"
              className="w-full h-full cursor-pointer hover:opacity-70 transition-opacity"
            />
          </Link>

          <Link href="/search">
            <img
              src="/svg/search.svg"
              alt="Search Icon"
              className=" cursor-pointer hover:opacity-70 transition-opacity"
            />
          </Link>

          <Link href="/wishlist">
            <img
              src="/svg/heart.svg"
              alt="Wishlist Icon"
              className=" cursor-pointer hover:opacity-70 transition-opacity"
            />
          </Link>

          <Link href="/cart">
            <img
              src="/svg/cart.svg"
              alt="Cart Icon"
              className=" cursor-pointer hover:opacity-70 transition-opacity"
            />
          </Link>
        </div>


      </div>
    </header>
  )
}
