import BlogCard from '@/components/custom/Blog-Card'
import ProductCard from '@/components/custom/Product-Card'
import HeroSection from '@/components/ui/home/HeroSection'
import Image from 'next/image'
import React from 'react'

const page = () => {
  return (
    <div>
       <HeroSection />
       
      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <ProductCard name="Side table" image="/modern-wooden-side-table.png" />
            <ProductCard name="Side table" image="/modern-white-side-table.png" />
          </div>
        </div>
      </section>

      {/* Top Picks Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-medium text-center text-black mb-12">Top Picks For You</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Find a bright ideal to suit your taste with our great selection of suspension, floor and table lights.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductCard name="Trenton modular sofa_3" price="Rs. 25,000.00" image="/modern-beige-modular-sofa.png" />
            <ProductCard
              name="Granite dining table with dining chair"
              price="Rs. 25,000.00"
              image="/granite-dining-set.png"
            />
            <ProductCard name="Outdoor bar table and stool" price="Rs. 25,000.00" image="/outdoor-bar-table-stools.png" />
            <ProductCard
              name="Plain console with teak mirror"
              price="Rs. 25,000.00"
              image="/placeholder-poagi.png"
            />
          </div>

          <div className="text-center mt-12">
            <button className="text-black border-b-2 border-black pb-2 hover:border-gray-600 transition-colors">
              View More
            </button>
          </div>
        </div>
      </section>

      {/* Asgaard Sofa Section */}
      <section className="py-16 bg-[#FFF9E5]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <Image
                src="/asgaard-beige-sofa.png"
                alt="Asgaard sofa"
                width={600}
                height={500}
                className="object-contain"
              />
            </div>
            <div className="text-center lg:text-left space-y-6">
              <p className="text-2xl font-medium text-black">New Arrivals</p>
              <h2 className="text-4xl lg:text-5xl font-bold text-black">Asgaard sofa</h2>
              <button className="border-2 border-black px-12 py-4 text-black hover:bg-black hover:text-white transition-colors">
                Order Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Blogs Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-medium text-center text-black mb-4">Our Blogs</h2>
          <p className="text-gray-600 text-center mb-12">
            Find a bright ideal to suit your taste with our great selection
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <BlogCard
              title="Going all-in with millennial design"
              date="03 Aug 2022"
              image="/millennial-interior.png"
            />
            <BlogCard
              title="Going all-in with millennial design"
              date="03 Aug 2022"
              image="/millennial-workspace.png"
            />
            <BlogCard
              title="Going all-in with millennial design"
              date="03 Aug 2022"
              image="/placeholder.svg?height=300&width=400"
            />
          </div>

          <div className="text-center mt-12">
            <button className="text-black border-b-2 border-black pb-2 hover:border-gray-600 transition-colors">
              View All Post
            </button>
          </div>
        </div>
      </section>

      {/* Our Instagram Section */}
      <section className="py-16 bg-[#FAF4F4]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-black mb-4">Our Instagram</h2>
          <p className="text-gray-600 mb-8">Follow our store on Instagram</p>
          <button className="bg-white px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition-shadow">
            Follow Us
          </button>
        </div>
      </section> 
    </div>
  )
}

export default page