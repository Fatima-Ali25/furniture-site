import ProductCard from '@/components/custom/Product-Card'
import React from 'react'

const TopPicksTable = () => {
  return (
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
  )
}

export default TopPicksTable