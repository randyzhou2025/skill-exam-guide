import { apiFetch, getToken } from "@/lib/api";

export function projectIdForSlug(slug: string): string {
  return `jk-exam-${slug}`;
}

export function trackExamDetailView(slug: string): void {
  const projectId = projectIdForSlug(slug);
  void apiFetch("/api/analytics/homepage-project-click", {
    method: "POST",
    body: JSON.stringify({ projectId }),
  }, getToken()).catch(() => {
    /* silent */
  });
}
