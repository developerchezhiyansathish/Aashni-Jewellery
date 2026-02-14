import { HeroSection } from "@/components/home/hero-section";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { BrandStory } from "@/components/home/brand-story";
import { ProductShowcase } from "@/components/home/product-showcase";
import { NewsletterSection } from "@/components/home/newsletter";
import HeaderNew from "@/components/layout/headernew";
import SecondHero from "@/components/homeTwo/SecondHero";
import AboutSection from "@/components/homeTwo/AboutSection";
import CraftedWithPurpose from "@/components/homeTwo/CraftedWithPurpose";
import LegacyOfTrust from "@/components/homeTwo/LegacyOfTrust";
import BespokeJourney from "@/components/homeTwo/BespokeJourney";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* <HeroSection />
      <FeaturedCollections />
      <ProductShowcase />
      <BrandStory />
      <NewsletterSection /> */}
      <SecondHero />
      <AboutSection />
      <CraftedWithPurpose />
      <LegacyOfTrust />
      <BespokeJourney />
    </div>
  );
}
