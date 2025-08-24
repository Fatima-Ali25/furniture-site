import Button from '@/components/custom/Button'
import React from 'react'

const OurInstagram = () => {
  return (
    <section
  className="py-16 bg-[url('/images/bg-follow.png')] bg-cover bg-center bg-no-repeat h-[450px]"
>
  <div className="layout text-center rounded-2xl w-[454px] h-[202px] bg-amber-400 flex flex-col gap-5">
    <h2 className="text-6xl font-bold text-black">Our Instagram</h2>
    <p className="text-black text-xl">Follow our store on Instagram</p>
    <Button label={'Follow Us'} className='w-20 h-5 '/>
  </div>
</section>

  )
}

export default OurInstagram