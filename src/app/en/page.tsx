import { homeMetadata } from "@/app/site-layout";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata = homeMetadata("en", "hire");

export default function Home() {
  return <LandingPage locale="en" mode="hire" />;
}
