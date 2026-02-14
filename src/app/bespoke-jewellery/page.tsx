import ProductsPage from "@/components/bespoke/AllProducts";
import BeSpokeBanner from "@/components/bespoke/BeSpokeBanner";
import BespokeJewelryMasonry from "@/components/bespoke/BespokeJewelryMasonry";
import React from "react";

const page = () => {
  return (
    <>
      <div className="min-h-screen">
        <BeSpokeBanner />
        <BespokeJewelryMasonry />
      </div>
    </>
  );
};

export default page;
