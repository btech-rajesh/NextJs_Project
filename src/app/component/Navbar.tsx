import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-blue-600">ChatApp</h1>
        <div className="space-x-6">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <Link href="/site/about" className="hover:text-blue-600">
            About
          </Link>
          <Link href="/site/contact" className="hover:text-blue-600">
            Contact
          </Link>
          <Link href="/site/login" className="hover:text-blue-600">
            Login
          </Link>
          <Link href="/site/signup" className="hover:text-blue-600">
            Sign Up
          </Link>
          <Link href="/component/dashboard" className="hover:text-blue-600">
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}
