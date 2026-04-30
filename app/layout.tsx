import type { Metadata } from "next";
import "./globals.css";
import { AppWrapper } from "./context/AppContext";

export const metadata: Metadata = {
  title: "Laundry App",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppWrapper>
          <main>{children}</main>
        </AppWrapper>
      </body>
    </html>
  );
}