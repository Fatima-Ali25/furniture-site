'use client'
import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center" style={{ backgroundColor: "#FBEBB5" }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-medium text-black leading-tight">Rocket single seater</h1>
            <button className="text-black border-b-2 border-black pb-2 hover:border-gray-600 transition-colors">
              Shop Now
            </button>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <Image
                src="/modern-cream-armchair.png"
                alt="Rocket single seater chair"
                width={500}
                height={600}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
