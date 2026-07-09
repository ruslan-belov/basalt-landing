import Link from "next/link";
import { LogoMark } from "./logo-mark";

export function Footer() {
  return (
    <footer className="py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <LogoMark className="h-6 w-6" />
          <span className="text-sm font-semibold tracking-tight text-foreground">
            Basalt
          </span>
        </Link>
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} Basalt. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="mailto:r.bilovol94@gmail.com"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            Contact
          </a>
          <a
            href="#product"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            Product
          </a>
        </div>
      </div>
    </footer>
  );
}
