import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Performance Hub V2",
  description: "CSV-first rugby performance reporting for coaches and players."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="grid-noise" />
        {children}
      </body>
    </html>
  );
}
