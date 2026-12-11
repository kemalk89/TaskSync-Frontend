import { Metadata } from "next";
import { OnboardingPage } from "./client-components/OnboardingPage";

export const metadata: Metadata = {
  title: "Onboarding",
};

export default function Page() {
  return <OnboardingPage />;
}
