import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Navbar() {
  return (
    <nav className="container my-4 bg-white shadow rounded-lg px-3">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/images/tabler_paint.png"
            alt="Logo"
            className="h-8 w-auto"
          />
          <p className="text-black font-semibold uppercase w-[167px] leading-[110%]">Sabar Paint Coating</p>
        </Link>

        {/* Links */}
        <div className="hidden md:flex gap-12 items-center">
          <Link href="/" className="text-[#7F8892] uppercase text-base font-medium    hover:text-[#E54521]">
            Home
          </Link>
          <Link href="/about" className="text-[#7F8892] uppercase text-base font-medium hover:text-[#E54521]">
            About
          </Link>
          <Link href="/services" className="text-[#7F8892] uppercase text-base font-medium hover:text-[#E54521]">
            Services
          </Link>
          <Link href="/contact" className="text-[#7F8892] uppercase text-base font-medium hover:text-[#E54521]">
            Contact us
          </Link>
          <Button>Get a Quote</Button>
        </div>

      </div>
    </nav>
  );
}
