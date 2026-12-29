import styles from "./page.module.css";
import { auth } from "./auth";
import { SignIn } from "./components/sign-in";
import { getCurrentLanguage, getDictionary } from "./dictionaries";

export default async function Home() {
  const session = await auth();
  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.ctas}>
          {session?.user ? (
            <div>
              <h1>{dict.home.ideasTitle}</h1>
              <ul>
                <li>{dict.home.lastVisitedTickets}</li>
                <li>{dict.home.lastAddedComments}</li>
              </ul>
            </div>
          ) : (
            <SignIn />
          )}
        </div>
      </main>
      {!session?.user && (
        <footer className={styles.footer}>
          Copyright © 2023 - {new Date().getFullYear()} TaskSync
        </footer>
      )}
    </div>
  );
}
