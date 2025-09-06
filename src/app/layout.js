// src/app/layout.js
import "./globals.css";
import MotionProvider from "@/providers/MotionProvider";
import MenuShell from "@/components/MenuShell"; // client wrapper around StaggeredMenu
import SplashCursor from "@/components/SplashCursor";
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });

export const metadata = {
  title: "Studio",
  description: "Creative production",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${display.variable} bg-neutral-950 text-neutral-100 antialiased`}>
        {/* Fluid cursor sits low so it never steals clicks */}
        <div className="fixed inset-0 z-10 pointer-events-none">
          <SplashCursor />
        </div>
        

        {/* Menu layer: fixed, full-height, clickable, above everything */}
        <div className="fixed inset-0 z-[60] pointer-events-none">
          <div className="h-full pointer-events-auto">
            <MenuShell />
          </div>
        </div>

        {/* App content */}
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
