import type { Metadata } from "next";
import "./globals.css";
import { AppStateProvider } from "@/lib/AppState";
import { Footer, Header } from "@/components/SiteShell";
export const metadata: Metadata = { title: "CollabAI — Find your people", description: "Thoughtful collaboration begins here." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><AppStateProvider><Header/><main>{children}</main><Footer/></AppStateProvider></body></html>; }
