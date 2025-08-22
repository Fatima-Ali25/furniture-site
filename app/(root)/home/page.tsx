import BlogCard from '@/components/custom/Blog-Card'
import ProductCard from '@/components/custom/Product-Card'
import AsgaardSofa from '@/components/ui/home/AsgaardSofa'
import FeaturedProduct from '@/components/ui/home/Featured-Product'
import HeroSection from '@/components/ui/home/HeroSection'
import OurBlog from '@/components/ui/home/OurBlog'
import OurInstagram from '@/components/ui/home/OurInstagram'
import TopPicksTable from '@/components/ui/home/Top-picks'
import Image from 'next/image'
import React from 'react'

const page = () => {
  return (
    <div>
       <HeroSection />
       
      {/* Featured Products Section */}
      <FeaturedProduct />

      {/* Top Picks Section */}
     <TopPicksTable />

      {/* Asgaard Sofa Section */}
      <AsgaardSofa />

      {/* Our Blogs Section */}
      <OurBlog />
      {/* Our Instagram Section */}
      <OurInstagram />
    </div>
  )
}

export default page