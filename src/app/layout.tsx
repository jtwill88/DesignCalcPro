import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "DesignCalcPro – EPC & Design Engineering Platform",
  description:
    "Integrated platform for EPC and design engineering: interactive P&ID, process calculations, process models, deliverables management, and project document control.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex font-sans">
        <NavBar />
        <main className="flex-1 bg-slate-50 overflow-auto">{children}</main>
      </body>
    </html>
  );
}
