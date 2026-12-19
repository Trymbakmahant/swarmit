import type { Metadata } from "next";
import "./style.css";

export const metadata: Metadata = {
  title: "2026 in Review | Yearmark",
  description:
    "Explore Mira's sample year in pictures, numbers and turning points.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
