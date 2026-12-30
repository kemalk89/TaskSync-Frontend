import Image from "next/image";
import { auth } from "../auth";
import { Metadata } from "next";
import { getCurrentLanguage, getDictionary } from "../dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const session = await auth();

  if (!session?.user) {
    return {};
  }

  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  return {
    title: dict.profile.title,
  };
}

export default async function Page() {
  const session = await auth();

  if (!session?.user) {
    return null;
  }

  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  return (
    <div>
      <Image
        src={session.user.image ?? "images/default-profile-image.svg"}
        alt={dict.profile.userImage}
        width={70}
        height={70}
      />
      <h2>{session.user.name}</h2>
      <p>{session.user.email}</p>
      <p>{dict.profile.lastLogin} </p>
    </div>
  );
}
