"use client";

import { useEffect } from "react";
import { trackExamDetailView } from "@/lib/analytics";

export function DetailAnalytics({ slug }: { slug: string }) {
  useEffect(() => {
    trackExamDetailView(slug);
  }, [slug]);
  return null;
}
