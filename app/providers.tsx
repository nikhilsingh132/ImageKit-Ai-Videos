"use client";

import { ToastProvider } from "@/contexts/ToastContext";
import { SessionProvider } from "next-auth/react";
import { ImageKitProvider } from "@imagekit/next";

const ImageKitPublicUrl = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_URL!;

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ToastProvider>
        <SessionProvider refetchInterval={5 * 60}>
          <ImageKitProvider urlEndpoint={ImageKitPublicUrl}>
            {children}
          </ImageKitProvider>
        </SessionProvider>
      </ToastProvider>
    </>
  );
}
