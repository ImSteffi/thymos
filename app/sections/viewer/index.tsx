import styles from "./index.module.scss";

const SPLATS = [
  {
    id: "viewer-5f41cc74",
    src: "/ss/s?id=5f41cc74",
    title: "3D splat 5f41cc74",
  },
  {
    id: "viewer-9a091936",
    src: "/ss/s?id=9a091936",
    title: "3D splat 9a091936",
  },
] as const;

export default function Viewer() {
  return (
    <section
      id="viewer-section"
      className={styles.viewer}
      aria-label="3D viewers"
    >
      <div className={styles.grid}>
        {SPLATS.map((splat) => (
          <div key={splat.id} className={styles.frame}>
            <iframe
              id={splat.id}
              className={styles.iframe}
              title={splat.title}
              allow="fullscreen; xr-spatial-tracking"
              src={splat.src}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
