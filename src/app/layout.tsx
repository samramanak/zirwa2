// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Simple Next.js Website",
  description: "Home, About and Contact pages with layout",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {/* Navbar */}
        <header className="bg-white shadow-md">
          <nav className="max-w-4xl mx-auto flex justify-between items-center p-4">
            {/* Logo Image */}
            <div className="flex items-center gap-2">
              <Image
                src="/js.png.jpg"
                alt="js.png.jpg"
                width={40}
                height={40}
              />
              <h1 className="font-bold text-lg">My Website</h1>
            </div>

            {/* Navigation Links */}
            <div className="flex gap-6">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <Link href="/about" className="hover:text-blue-600">About</Link>
              <Link href="/contact" className="hover:text-blue-600">Contact</Link>
            </div>
          </nav>
        </header>

        {/* Page Content */}
        <main className="max-w-4xl mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="text-center p-4 text-sm text-gray-600">
          © {new Date().getFullYear()} My Website
        </footer>
      </body>
    </html>
  );
}