"use client";

import dynamic from "next/dynamic";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header/header";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Footer from "@/components/footer/footer";
import Preloader from "@/components/preloader";
import SocketContextProvider from "@/contexts/socketio";

const Particles = dynamic<any>(() => import("@/components/Particles"), {
  ssr: false,
  loading: () => null,
});
const ElasticCursor = dynamic(() => import("@/components/ui/ElasticCursor"), {
  ssr: false,
  loading: () => null,
});
const EasterEggs = dynamic(() => import("@/components/easter-eggs"), {
  ssr: false,
  loading: () => null,
});
const RemoteCursors = dynamic(() => import("@/components/realtime/remote-cursors"), {
  ssr: false,
  loading: () => null,
});

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="dark">
      <Particles className="fixed inset-0 -z-10 animate-fade-in" quantity={100} />
      <Preloader>
        <SocketContextProvider>
          <RemoteCursors />
          <TooltipProvider>
            <Header />
            {children}
            <Footer />
          </TooltipProvider>
        </SocketContextProvider>
        <Toaster />
        <EasterEggs />
        <ElasticCursor />
      </Preloader>
    </ThemeProvider>
  );
}
