'use client'

import Image from "next/image"

interface ProductCardProps {
  name: string
  price?: string
  image: string
  className?: string
}

export default function ProductCard({ name, price, image, className = "" }: ProductCardProps) {
  return (
    <div className={`group cursor-pointer ${className}`}>
      <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
        <Image
          src={image || "/placeholder.svg"}
          alt={name}
          width={300}
          height={300}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h3 className="font-medium text-gray-900 mb-1">{name}</h3>
      {price && <p className="text-gray-600">{price}</p>}
    </div>
  )
}
