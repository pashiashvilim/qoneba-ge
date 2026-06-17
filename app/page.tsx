import { HeroSection } from "@/components/home/HeroSection";
import { MarqueeSection } from "@/components/home/MarqueeSection";
import { QuickCategories } from "@/components/home/QuickCategories";
import { VipEliteSection } from "@/components/home/VipEliteSection";
import { VipListings } from "@/components/home/VipListings";
import { NewProjects } from "@/components/home/NewProjects";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <HeroSection />
      <MarqueeSection />
      <QuickCategories />
      <VipEliteSection />
      <VipListings />
      <NewProjects />
    </main>
  );
}
