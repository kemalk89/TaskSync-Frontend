import Image from "next/image";
import { auth } from "../auth";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const session = await auth();

  if (!session?.user) return {};

  return {
    title: `Mein Profil`,
  };
}

export default async function Page() {
  const session = await auth();

  if (!session?.user) return null;

  return (
    <div>
      <Image
        src={session.user.image ?? "images/default-profile-image.svg"}
        alt="User Avatar"
        width={70}
        height={70}
      />
      <h2>{session.user.name}</h2>
      <p>{session.user.email}</p>
      <p>Last Login: </p>
    </div>
  );
}
