"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import DestinationsSection from "@/components/DestinationsSection";
import CuisineSection from "@/components/CuisineSection";
import GallerySection from "@/components/GallerySection";
import VideoSection from "@/components/VideoSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <DestinationsSection />
        <CuisineSection />
        <GallerySection />
        <VideoSection />
      </main>
      <Footer />
    </>
  );
}
