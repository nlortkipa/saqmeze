import { homeMetadata } from "@/app/site-layout";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata = homeMetadata("en", "work");

export default function Home() {
  return <LandingPage locale="en" mode="work" />;
}
