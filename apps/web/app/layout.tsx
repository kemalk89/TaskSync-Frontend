import type { Metadata } from "next";
import localFont from "next/font/local";
import { NavMenu } from "./components/nav-menu";
import { Container } from "react-bootstrap";

import { Providers } from "./providers";
import { ToastContainer } from "@app/ui-components";
import { getDictionary, getCurrentLanguage } from "./dictionaries";
import { fetchCurrentUserRoles } from "./page-utils";

import "./globals.scss";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export async function generateMetadata(): Promise<Metadata> {
  const currentLanguage = await getCurrentLanguage();
  const dictionary = await getDictionary(currentLanguage);

  return {
    title: "TaskSync",
    description: dictionary.app.description,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentLanguage = await getCurrentLanguage();
  const dictionary = await getDictionary(currentLanguage);
  const roles = await fetchCurrentUserRoles();

  return (
    <html lang={currentLanguage}>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Providers
          dictionary={dictionary}
          currentLng={currentLanguage}
          currentUserRoles={roles}
        >
          <ToastContainer />
          <NavMenu />
          <Container fluid="xl" style={{ paddingTop: 8 }}>
            {children}
          </Container>
        </Providers>
      </body>
    </html>
  );
}
