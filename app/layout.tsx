import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geist = Geist({ variable:"--font-sans", subsets:["latin"] });
const mono = Geist_Mono({ variable:"--font-mono", subsets:["latin"] });
export const metadata: Metadata = { title:"RefrigLab — Thermal Research Workspace", description:"Analyze, compare, and report vapor-compression refrigeration experiments." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body className={`${geist.variable} ${mono.variable}`}>{children}</body></html>; }
