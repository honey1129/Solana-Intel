// app/layout.tsx
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import Providers from "./providers";


const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });


export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="zh">
        <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}>
        <Providers>{children}</Providers>
        </body>
        </html>
    );
}