'use client'
import BlogCard from '@/components/custom/Blog-Card'
import Button from '@/components/custom/Button'
import React from 'react'

const OurBlog = () => {
  return (
    <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-medium text-center text-black mb-4">Our Blogs</h2>
          <p  className="text-gray-600 text-center mb-12">
            Find a bright ideal to suit your taste with our great selection
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <BlogCard
              title="Going all-in with millennial design"
              date="03 Aug 2022"
              image="/images/blog-1.png"
            />
            <BlogCard
              title="Going all-in with millennial design"
              date="03 Aug 2022"
              image="/images/blog-2.png"
            />
            <BlogCard
              title="Going all-in with millennial design"
              date="03 Aug 2022"
              image="/images/blog-3.png"
            />
          </div>

          <div className="text-center mt-12">
            <Button label={'View All Post'} />
           </div>
        </div>
      </section>

  )
}

export default OurBlog