import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../public/images/gym.jpg'; // Pastikan path benar

export default function Navbar() {
  return (
    <nav className="bg-black text-white py-4 px-6">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo dan Teks dengan jarak sedikit */}
        <div className="flex items-center gap-6"> {/* gap-2 memberikan jarak kecil */}
          <Image 
            src={Logo} 
            alt="Gym Logo" 
            width={50} 
            height={50} 
            className="rounded-full"
          />
          <span className="text-2xl font-bold">Lasguard Gym</span>
        </div>
        
        {/* Navigation Links */}
        <div className="hidden md:flex space-x-8">
          <Link href="/" className="hover:text-orange-600 font-medium transition-colors">Home</Link>
          <Link href="/membership" className="hover:text-orange-600 font-medium transition-colors">Membership</Link>
          <Link href="/facility" className="hover:text-orange-600 font-medium transition-colors">Facility</Link>
          <Link href="/aboutus" className="hover:text-orange-600 font-medium transition-colors">Abous Us</Link>
            <Link href="/login" className="hover:text-orange-600 font-bold transition-colors">Login</Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
}