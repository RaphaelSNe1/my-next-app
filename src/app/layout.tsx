import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "PMF Store",
  description: "Making PMF Store with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navigation Menu */}
        <nav>
          <ul className="list">
            <li className="home"><Link href="/">Home</Link></li>
            <li className="shop"><Link href="/shop">Shop</Link></li>
            <li className="about"><Link href="/about">About</Link></li>
            <li className="other"><Link href="/other">Other</Link></li>
          </ul>
        </nav>

        {/* Page content */}
        <main>{children}</main>
      </body>
    </html>
  );
}
