'use client'
import Button from '@/components/custom/Button'
import Image from 'next/image'
import React from 'react'

const AsgaardSofa = () => {
  return (
    <section className="py-16 bg-[#FFF9E5] flex items-center justify-center">
        <div className="layout items-center justify-center flex flex-col">
            <div className="flex justify-center">
              <Image
                src="/images/Asgaard-sofa.png"
                alt="Asgaard sofa"
                width={983}
                height={799}
                className="object-cover"
              />
            </div>
            <div className="w-[331px] h-[205px] flex flex-col justify-center items-center gap-8">
              <p className="text-2xl font-medium text-black">New Arrivals</p>
              <h2 className="text-3xl lg:text-5xl font-bold text-black">Asgaard sofa</h2>
              <Button label={'Order Now'} className='text-xl border-2' />
           </div>
        </div>
      </section>
  )
}

export default AsgaardSofa