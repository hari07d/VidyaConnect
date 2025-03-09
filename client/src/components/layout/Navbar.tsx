import { Link } from "wouter";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container mx-auto">
        <nav className="flex items-center justify-between h-16">
          <Link href="/">
            <a className="font-semibold">Temple Management System</a>
          </Link>
        </nav>
      </div>
    </header>
  );
}