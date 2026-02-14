import AboutBanner from "@/components/about/AboutBanner";
import IntimateCraftsmanship from "@/components/about/IntimateCraftsmanship";
import RenownedAteliers from "@/components/about/RenownedAteliers";
import VisionToHeirloom from "@/components/about/VisionToHeirloom";
import React from "react";

const page = () => {
  return (
    <>
      <div className="min-h-screen">
        <AboutBanner />
        <IntimateCraftsmanship />
        <VisionToHeirloom />
        <RenownedAteliers />
      </div>
    </>
  );
};

export default page;
