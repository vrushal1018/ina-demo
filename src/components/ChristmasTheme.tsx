"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    INA_XMAS_CONFIG?: {
      endpoint?: string;
      [key: string]: unknown;
    };
    InaXmas?: {
      init: () => void;
      destroy: () => void;
    };
  }
}

export default function ChristmasTheme() {
  const pathname = usePathname();

  useEffect(() => {
    // Keep admin panel uncluttered
    if (pathname?.startsWith("/admin")) {
      window.InaXmas?.destroy();
      return;
    }

    window.INA_XMAS_CONFIG = {
      ...(window.INA_XMAS_CONFIG || {}),
      endpoint: "/api/xmas-greeting",
    };

    const existingScript = document.getElementById("ina-xmas-script") as HTMLScriptElement | null;
    if (existingScript) {
      window.InaXmas?.init();
      return;
    }

    const script = document.createElement("script");
    script.id = "ina-xmas-script";
    script.src = "/christmas-overlay.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      window.InaXmas?.destroy();
    };
  }, [pathname]);

  return null;
}

