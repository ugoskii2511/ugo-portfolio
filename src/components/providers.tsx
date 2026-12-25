"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { BookingModalProvider } from "@/components/booking-modal";

export function Providers({
  children,
  forcedTheme,
}: {
  children: ReactNode;
  forcedTheme?: string;
}) {
  return (
    <ThemeProvider forcedTheme={forcedTheme}>
      <BookingModalProvider>{children}</BookingModalProvider>
    </ThemeProvider>
  );
}
