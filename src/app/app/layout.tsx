import type { Metadata } from "next";
import { AppDataProvider } from "@/hooks/use-app-data";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { EntryModal } from "@/components/entry/entry-modal";
import { MemoScanner } from "@/components/memo/memo-scanner";
import { ListScanner } from "@/components/boards/list-scanner";
import { BoughtDialogs } from "@/components/boards/bought-dialogs";
import { SessionWatch } from "@/components/system/session-watch";
import { Toasts } from "@/components/layout/toasts";
import { RemindersBar } from "@/components/layout/reminders-bar";
import { SectionScope } from "@/components/layout/section-scope";

// Authenticated area. Guarded by src/proxy.ts (no session → back to the landing page).
// Private, so never in search results.
export const metadata: Metadata = { title: "App", robots: { index: false, follow: false } };
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppDataProvider>
      <SectionScope>
      <div className="flex min-h-screen min-h-dvh">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          {/* Bottom-nav padding so content doesn't hide under it on mobile. */}
          <main className="flex-1 pb-[var(--bottomnav-h)] lg:pb-0">
            <RemindersBar />
            {children}
          </main>
        </div>
      </div>
      <BottomNav />
      <EntryModal />
      <MemoScanner />
      <ListScanner />
      <BoughtDialogs />
      <SessionWatch />
      <Toasts />
      </SectionScope>
    </AppDataProvider>
  );
}
