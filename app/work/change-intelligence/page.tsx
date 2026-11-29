import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CaseStudyView from "./CaseStudyView";

// The numbers on this page are targets, not measured results yet.
// It renders in development only. To publish, replace the values in
// content.ts with real measurements and set SHOW_CASE_STUDY=1.
const PUBLISHED = process.env.SHOW_CASE_STUDY === "1";
const ENABLED = PUBLISHED || process.env.NODE_ENV !== "production";

export const metadata: Metadata = {
  title: "From two scans to an answer — Thymos",
  description: "A GPU pipeline that compares two scans of the same space and reports what changed, by how much, and what comes next.",
  robots: PUBLISHED ? undefined : { index: false, follow: false },
};

export default function ChangeIntelligencePage() {
  if (!ENABLED) notFound();
  return <CaseStudyView showPreviewBadge={!PUBLISHED} />;
}
