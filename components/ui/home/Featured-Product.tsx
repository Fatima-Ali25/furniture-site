"use client";
import Button from "@/components/custom/Button";
import ProductCard from "@/components/custom/Product-Card";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const FeaturedProduct = () => {
  return (
    <section className="max-w-screen py-16 flex items-center justify-center bg-[#FAF4F4]">
      <div className="layout flex items-center justify-center gap-20">
        {/* left side div */}
        <div className="w-[605px] h-[563px] group flex flex-col items-center justify-center relative">
          <Image
            src={"/images/side-table.png"}
            alt={"side Table"}
            width={500}
            height={500}
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <h2 className="text-4xl font-medium text-black text-center absolute left-10 bottom-40">Side Tabe</h2>
          <Button label={"View More"} className="absolute left-10 bottom-20" />
          {/* <ProductCard name="Side table" image="/images/side-table-2.png" /> */}
        </div>
        {/* right side */}
        <div className="w-[605px] h-[563px] group relative flex flex-col items-center justify-center">
          <Image
            src={"/images/side-table-2.png"}
            alt={"side Table"}
            width={500}
            height={500}
             className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <h2 className="text-4xl font-medium text-black absolute left-10 bottom-40">Side Tabe</h2>
          <Button label={"View More"} className="absolute left-10 bottom-20" />
          {/* <ProductCard name="Side table" image="/images/side-table-2.png" /> */}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;
