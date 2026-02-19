"use client";

import React, { useEffect, useState } from "react";
import { MdCloudOff } from "react-icons/md"; // Using MdCloudOff as a reliable fallback

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-lg bg-destructive p-3 text-destructive-foreground shadow-lg flex items-center space-x-2 animate-in fade-in slide-in-from-bottom-2">
      <MdCloudOff className="h-6 w-6" />
      <span>You are offline. Changes will sync when online.</span>
    </div>
  );
}
