import { LoginPage } from "@app/ui-components";
import { Metadata } from "next";
import { Suspense } from "react";
import { getCurrentLanguage, getDictionary } from "../../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  return {
    title: dict.login.title,
  };
}

export default function Page() {
  return (
    <Suspense>
      <LoginPage />
    </Suspense>
  );
}
