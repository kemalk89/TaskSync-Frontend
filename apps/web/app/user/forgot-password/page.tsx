import { getCurrentLanguage, getDictionary } from "../../dictionaries";

export default async function ForgotPassword() {
  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  return <div>{dict.login.forgotPasswordTitle}</div>;
}
