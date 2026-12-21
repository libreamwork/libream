import React from "react";
import type { Metadata } from "next";
import { LIBREAM_SPOT_CONTENT } from "@/data/libream";
import { LibreamSpotView } from "@/components/LibreamSpotView";

export const metadata: Metadata = {
  title: `${LIBREAM_SPOT_CONTENT.name} — Application Debugging & Reliability Intelligence`,
  description: LIBREAM_SPOT_CONTENT.description,
  openGraph: {
    title: `${LIBREAM_SPOT_CONTENT.name} — Application Debugging & Reliability Intelligence`,
    description: LIBREAM_SPOT_CONTENT.description,
    images: [LIBREAM_SPOT_CONTENT.coverImage],
  },
};

export default function LibreamSpotPage() {
  return <LibreamSpotView />;
}
