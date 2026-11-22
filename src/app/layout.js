
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata = {
  title: "VISION.AI — See More",
  description:
    "An intelligent computer vision application powered by AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
