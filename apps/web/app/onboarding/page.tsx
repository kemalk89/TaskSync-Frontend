import { Metadata } from "next";
import { OnboardingPage } from "./client-components/OnboardingPage";
import { getCurrentLanguage, getDictionary } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  return {
    title: dict.onboarding.title,
  };
}

export default function Page() {
  return <OnboardingPage />;
}
