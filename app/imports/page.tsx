import { AppShell } from "@/components/app-shell";
import { UploadPanel } from "@/components/upload/upload-panel";

export default function ImportsPage() {
  return (
    <AppShell title="Match Imports" eyebrow="CSV Ingestion">
      <UploadPanel />
    </AppShell>
  );
}
