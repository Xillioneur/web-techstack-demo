"use client";

import React, { useState, useEffect } from "react";
import { Button } from "~/components/ui/button"; // shadcn/ui Button
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "~/components/ui/toast"; // Assuming shadcn/ui toast components
import { useToast } from "~/components/ui/use-toast"; // Assuming shadcn/ui useToast hook

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: Array<string>;
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { toast } = useToast(); // Using shadcn/ui toast for the prompt

  useEffect(() => {
    // Count sessions for intelligent prompting
    let sessionCount = parseInt(localStorage.getItem("pwa-session-count") || "0");
    sessionCount++;
    localStorage.setItem("pwa-session-count", sessionCount.toString());

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);

      // Only show prompt after 2 sessions
      if (sessionCount >= 2) {
        setIsVisible(true);
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      return;
    }

    // Hide the prompt
    setIsVisible(false);

    // Show the browser's install prompt
    deferredPrompt.prompt();

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      toast({
        title: "LuminaTasks installed!",
        description: "Enjoy your task management experience.",
      });
      console.log("User accepted the PWA install prompt");
    } else {
      toast({
        title: "Installation dismissed",
        description: "You can install LuminaTasks anytime from your browser menu.",
      });
      console.log("User dismissed the PWA install prompt");
    }

    // Clear the deferred prompt, as it can only be used once
    setDeferredPrompt(null);
  };

  if (!isVisible || !deferredPrompt) {
    return null;
  }

  return (
    <ToastProvider>
      <Toast open={isVisible} onOpenChange={setIsVisible} className="p-4 bg-background border shadow-lg rounded-md flex justify-between items-center fixed bottom-4 left-4 right-4 md:left-auto md:right-4 max-w-sm z-50">
        <div>
          <ToastTitle>Install LuminaTasks</ToastTitle>
          <ToastDescription>Add LuminaTasks to your home screen for quick access!</ToastDescription>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsVisible(false)}>
            Later
          </Button>
          <Button onClick={handleInstallClick}>Install</Button>
        </div>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}
