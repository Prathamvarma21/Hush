import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { NewArrivalsSection } from "@/components/home/NewArrivalsSection";
import { UniverseSection } from "@/components/home/UniverseSection";
import { CollectionsSection } from "@/components/home/CollectionsSection";
import { ArtOfBagSection } from "@/components/home/ArtOfBagSection";
import { CampaignGallerySection } from "@/components/home/CampaignGallerySection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <NewArrivalsSection />
      <UniverseSection />
      <CollectionsSection />
      <ArtOfBagSection />
      <CampaignGallerySection />
      <ReviewsSection />
      <NewsletterSection />
    </>
  );
}
