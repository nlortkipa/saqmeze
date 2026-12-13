import { homeMetadata } from "@/app/site-layout";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata = homeMetadata("ka", "work");

export default function Home() {
  return <LandingPage locale="ka" mode="work" />;
}
