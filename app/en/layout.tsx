import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "AutoDiary — Focus on what you do. Your day, documented.",
  description: "Bring scattered activity into one clear story. AutoDiary for Windows activity capture and local AI analysis.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "AutoDiary — Focus on what you do. Your day, documented.",
    description: "From organized activities to connected tasks and daily diaries. AutoDiary for Windows.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
