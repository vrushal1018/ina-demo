import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Linework Demo",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LineworkDemoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
