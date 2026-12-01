import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "AutoDiary — 하던 일에 집중하세요. 하루는 기록됩니다.",
  description: "여러 창에 흩어진 활동을 모아 하나의 맥락으로. Windows 활동 수집과 로컬 AI 분석을 위한 AutoDiary.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "AutoDiary — 하던 일에 집중하세요. 하루는 기록됩니다.",
    description: "활동 정리부터 작업 연결과 하루 기록까지. AutoDiary for Windows.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ko"><body>{children}</body></html>;
}
