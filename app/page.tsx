import styles from "./page.module.scss";

import Hero from "./sections/hero";
import Inquiry from "./sections/inquiry";
import Viewer from "./sections/viewer";

export default function Home() {
  return (
    <div className={styles.app}>
      <main className={styles.main}>
        <Hero />
        <Inquiry />
        <Viewer />
      </main>
    </div>
  );
}
