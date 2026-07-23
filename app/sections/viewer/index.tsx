import styles from "./index.module.scss";

export default function Viewer() {
  return (
    <section
      id="viewer-section"
      className={styles.viewer}
      aria-label="3D viewer"
    >
      <div className={styles.frame}>
        <iframe
          id="viewer"
          className={styles.iframe}
          title="3D Gaussian splat viewer"
          allow="fullscreen; xr-spatial-tracking"
          src="https://superspl.at/s?id=b7c8d8c5"
          loading="lazy"
        />
      </div>
    </section>
  );
}
