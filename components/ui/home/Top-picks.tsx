import Button from "@/components/custom/Button";
import ProductCard from "@/components/custom/Product-Card";
import React from "react";

const TopPicksTable = () => {
  return (
    <section className="py-16 max-w-screen flex items-center justify-center bg-[#ffffff]">
      <div className="layout flex flex-col items-center justify-center gap-4 py-4">
        <h2 className="text-4xl font-medium text-center text-black">
          Top Picks For You
        </h2>
        <p className="text-[#9F9F9F] text-center text-lg font-medium ">
          Find a bright ideal to suit your taste with our great selection of
          suspension, floor and table lights.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <ProductCard
            name="Trenton modular sofa_3"
            price="Rs. 25,000.00"
            image="/images/card-1.png"
          />
          <ProductCard
            name="Granite dining table with dining chair"
            price="Rs. 25,000.00"
            image="/images/card-2.png"
          />
          <ProductCard
            name="Outdoor bar table and stool"
            price="Rs. 25,000.00"
            image="/images/card-3.png"
          />
          <ProductCard
            name="Plain console with teak mirror"
            price="Rs. 25,000.00"
            image="/images/card-4.png"
          />
        </div>

        <div className="text-center mt-12">
          <Button label={"view more"} />
        </div>
      </div>
    </section>
  );
};

export default TopPicksTable;
