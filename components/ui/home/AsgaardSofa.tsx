'use client'
import Button from '@/components/custom/Button'
import Image from 'next/image'
import React from 'react'

const AsgaardSofa = () => {
  return (
    <section className="py-16 bg-[#FFF9E5]">
        <div className="layout">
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
              <Button label={'Order Now'} />
           </div>
        </div>
        </div>
      </section>
  )
}

export default AsgaardSofa