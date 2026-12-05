import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-100 bg-white px-4 lg:px-0 sticky top-0 z-10">
      <div className="mx-auto flex h-16 max-w-5xl bg-linear-120 to-orange-50 from-zinc-50 border border-zinc-200 lg:px-6 px-4 py-2 rounded-full my-2 items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="text-xl lg:text-2xl font-bold tracking-tight"
        >
          ChatSupport<span className="text-gray-500">.AI</span>
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#features"
            className="group relative text-base font-medium text-gray-500 transition hover:text-black"
          >
            Features
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
          </a>

          <a
            href="#use-cases"
            className="group relative text-base font-medium text-gray-500 transition hover:text-black"
          >
            Use Cases
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
          </a>

          <a
            href="#faq"
            className="group relative text-base font-medium text-gray-500 transition hover:text-black"
          >
            FAQ
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
          </a>
        </div>

        {/* Sign In */}
        <Link
          href="/login"
          className="rounded-[1px] px-5 py-2 text-sm hover:scale-105 active:scale-95 font-medium transition bg-linear-210 hover:bg-zinc-700 hover:text-white border"
        >
          Sign In
        </Link>

      </div>
    </nav>
  );
}