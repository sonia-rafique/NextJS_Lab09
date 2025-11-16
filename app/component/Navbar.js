import Link from "next/link";
import { auth } from "@/auth";
import { LogoutButton } from "./LogoutButton";

export default async function Navbar() {
  const session = await auth();

  return (
    <nav className="flex justify-between items-center px-6 md:px-12 py-4 
      bg-white/10 backdrop-blur-xl shadow-lg border-b border-white/20 
      sticky top-0 z-50">

      <Link 
        href="/" 
        className="text-2xl font-extrabold bg-gradient-to-r from-purple-500 to-indigo-600 
        text-transparent bg-clip-text tracking-wide hover:opacity-90 transition"
      >
        MyNextApp
      </Link>

      <div className="flex items-center gap-6">
        {session ? (
          <>
            <div className="relative group">
              <img
                src={session.user.image || "/default-avatar.png"}
                alt={session.user.name}
                className="w-11 h-11 rounded-full border border-white/30 shadow-md 
                group-hover:scale-105 transition-transform duration-200"
              />

              <div className="absolute inset-0 rounded-full bg-purple-400/20 blur-xl opacity-0 
                group-hover:opacity-100 transition duration-300"></div>
            </div>

            <span className="text-gray-800 text-sm font-medium">
              Hello, <span className="text-purple-600">{session.user.name}</span>
            </span>

            <LogoutButton className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white" />
          </>
        ) : (
          <Link
            href="/signin"
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 
              text-white text-sm shadow-md hover:shadow-xl hover:scale-105 transition 
              duration-300"
          >
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
