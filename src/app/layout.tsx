import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "RECEIPT BOSS — AI Expense Tracker", description: "Snap it. Categorize it. Forget it. Tax time handled." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full antialiased"><body className="min-h-full flex flex-col bg-[#0F0F0F] text-[#F8FAFC] font-sans">{children}</body></html>; }
