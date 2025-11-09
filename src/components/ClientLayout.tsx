"use client";

import { ReactNode } from "react";
import Navbar from "./Navbar";
import Providers from "./Providers";

interface ClientLayoutProps {
  children: ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <Providers>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900">
        {children}
      </main>
    </Providers>
  );
}

