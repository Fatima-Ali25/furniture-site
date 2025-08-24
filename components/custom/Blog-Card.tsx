'use client'

import Image from "next/image"

interface BlogCardProps {
  title: string
  date: string
  image: string
}

export default function BlogCard({ title, date, image }: BlogCardProps) {
  return (
    <div className="group cursor-pointer w-[393px] h-[555px]">
      <div className="W-[393px] h-[393px] bg-gray-100 rounded-lg overflow-hidden mb-4">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h3 className="font-medium text-gray-900 mb-2 group-hover:text-gray-600 transition-colors">{title}</h3>
      <p className="text-sm text-gray-500">{date}</p>
    </div>
  )
}
