import React from "react";
import type { Metadata } from "next";
import { LIBREAM_CONVERTER_CONTENT } from "@/data/libream";
import { LibreamConverterView } from "@/components/LibreamConverterView";

export const metadata: Metadata = {
  title: `${LIBREAM_CONVERTER_CONTENT.name} — ${LIBREAM_CONVERTER_CONTENT.oneLiner}`,
  description: LIBREAM_CONVERTER_CONTENT.description,
  openGraph: {
    title: `${LIBREAM_CONVERTER_CONTENT.name} — ${LIBREAM_CONVERTER_CONTENT.oneLiner}`,
    description: LIBREAM_CONVERTER_CONTENT.description,
    images: [LIBREAM_CONVERTER_CONTENT.coverImage],
  },
};

export default function LibreamConverterPage() {
  return <LibreamConverterView />;
}
