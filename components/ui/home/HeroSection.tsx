'use client'
import Button from "@/components/custom/Button"
import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="max-w-screen flex items-center justify-center bg-[#FBEBB5]">
      <div className="layout bg-[#FBEBB5] flex items-center justify-center">
        <div className=" w-[440px] h-[276px] flex flex-col justify-start gap-12 items-start">
          {/* Left Content */}
          <h1 className="text-6xl lg:text-6xl font-medium text-black leading-tight">Rocket single seater</h1>
          {/* <Button label={"Shop Now"} /> */}
          <Button label="Shop Now" href="/shop" />
          </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-between">
          <Image
            src="/images/Rocket-hero.png"
            alt="Rocket single seater chair"
            width={587}
            height={1000}
            className="w-full h-full object-contain"
          />
        </div>

      </div>
    </section>
  )
}
