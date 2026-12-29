import Link from "next/link";
import { getCurrentLanguage, getDictionary } from "../dictionaries";

export async function SignIn() {
  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  return (
    <Link className="btn btn-primary" href="/api/auth/signin">
      {dict.navbar.signIn}
    </Link>
  );
}
