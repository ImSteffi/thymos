import styles from "./page.module.scss";

import Examples from "./sections/examples";
import Hero from "./sections/hero";
import Services from "./sections/services";
import Work from "./sections/work";

export default function Home() {
  return (
    <div className={styles.app}>
      <main className={styles.main}>
        <Hero />
        <Services />
        <Examples />
        <Work />
      </main>
    </div>
  );
}
