import ContactBanner from "@/components/contactus/ContactBanner";
import ContactUsSection from "@/components/contactus/ContactUsSection";
import OurOffices from "@/components/contactus/OurOffices";
import React from "react";

const page = () => {
  return (
    <>
      <div className="min-h-screen">
        <ContactBanner />
        <OurOffices />
        <ContactUsSection />
      </div>
    </>
  );
};

export default page;
