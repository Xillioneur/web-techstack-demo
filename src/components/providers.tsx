"use client";

import { useEffect } from "react";
import { setupOfflineSync } from "~/lib/offline-sync";
import { OfflineIndicator } from "~/components/offline-indicator";
import { PWAInstallPrompt } from "~/components/pwa-install-prompt";
import { TRPCReactProvider } from "~/lib/trpc/react";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const cleanup = setupOfflineSync();
    return () => cleanup();
  }, []);

  return (
    <TRPCReactProvider>
      {children}
      <OfflineIndicator />
      <PWAInstallPrompt />
    </TRPCReactProvider>
  );
}
