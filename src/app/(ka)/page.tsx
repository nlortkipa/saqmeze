import { homeMetadata } from "@/app/site-layout";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata = homeMetadata("ka", "hire");

export default function Home() {
  return <LandingPage locale="ka" mode="hire" />;
}
