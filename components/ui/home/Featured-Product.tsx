'use client'
import ProductCard from '@/components/custom/Product-Card'
import React from 'react'

const FeaturedProduct = () => {
  return (
    <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <ProductCard name="Side table" image="/images/side-table.png" />
            <ProductCard name="Side table" image="/images/side-table-2.png" />
          </div>
        </div>
      </section>
  )
}

export default FeaturedProduct