
  import Image from "next/image"

  interface ProductCardProps {
    name: string
    price?: string
    image: string
    className?: string
  }

  export default function ProductCard({ name, price, image, className = "" }: ProductCardProps) {
    return (
      <div className={`group cursor-pointer w-[287px] h-fit gap-3 flex flex-col ${className}`}>
        <div className=" w-[287px] h-[287px] rounded-lg overflow-hidden mb-4">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h3 className="font-medium text-lg w-[240] text-black">{name}</h3>
        {price && <p className="text-black text-2xl font-medium">{price}</p>}
      </div>
    )
  }
