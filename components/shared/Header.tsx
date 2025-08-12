'use client'

import Link from "next/link"
import { Search, Heart, ShoppingCart, User } from "lucide-react"

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-12">
            <Link href="/" className="text-black font-medium hover:text-gray-600 transition-colors">
              Home
            </Link>
            <Link href="/shop" className="text-black font-medium hover:text-gray-600 transition-colors">
              Shop
            </Link>
            <Link href="/about" className="text-black font-medium hover:text-gray-600 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-black font-medium hover:text-gray-600 transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-black hover:text-gray-600 transition-colors">
              <User size={20} />
            </button>
            <button className="text-black hover:text-gray-600 transition-colors">
              <Search size={20} />
            </button>
            <button className="text-black hover:text-gray-600 transition-colors">
              <Heart size={20} />
            </button>
            <button className="text-black hover:text-gray-600 transition-colors">
              <ShoppingCart size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
