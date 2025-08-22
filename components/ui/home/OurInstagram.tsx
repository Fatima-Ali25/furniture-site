import Button from '@/components/custom/Button'
import React from 'react'

const OurInstagram = () => {
  return (
    <section className="py-16 bg-[#FAF4F4]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-black mb-4">Our Instagram</h2>
          <p className="text-gray-600 mb-8">Follow our store on Instagram</p>
          <Button label={'Follow Us'}/>
         </div>
      </section> 
  )
}

export default OurInstagram