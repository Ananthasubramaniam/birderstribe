import { Hero } from "@/components/home/hero";
import { Introduction } from "@/components/home/introduction";
import { FeaturedActivities } from "@/components/home/featured-activities";
import { UpcomingEvents } from "@/components/home/upcoming-events";
import { PhotoShowcase } from "@/components/home/photo-showcase";
import { Conservation } from "@/components/home/conservation";
import { CommunityInvite } from "@/components/home/community-invite";
import { InstagramSection } from "@/components/home/instagram-section";
import { ClosingCta } from "@/components/home/closing-cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <Introduction />
      <FeaturedActivities />
      <UpcomingEvents />
      <PhotoShowcase />
      <Conservation />
      <CommunityInvite />
      <InstagramSection />
      <ClosingCta />
    </main>
  );
}
