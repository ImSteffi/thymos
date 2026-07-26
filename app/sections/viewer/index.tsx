import SplatStage, { type Splat } from "@/components/SplatStage";

import styles from "./index.module.scss";

const SPLATS: Splat[] = [
  { id: "283a2ab0", src: "/ss/s?id=283a2ab0", titleKey: "viewer.splatA" },
  { id: "f7c03652", src: "/ss/s?id=f7c03652", titleKey: "viewer.splatB" },
];

export default function Viewer() {
  return (
    <section
      id="viewer-section"
      className={styles.viewer}
      aria-label="3D viewers"
    >
      <div className={styles.grid}>
        {SPLATS.map((splat, index) => (
          <SplatStage
            key={splat.id}
            splat={splat}
            releaseAlign={index === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </section>
  );
}
