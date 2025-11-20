import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    <Link href="/" className="text-2xl font-bold text-gray-900">
                        Kindly<span className="text-primary">.</span>
                    </Link>
                </div>

                <div className="hidden md:flex md:items-center md:gap-8">
                    <Link href="/" className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
                        Home
                    </Link>
                    <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
                        About
                    </Link>
                    <Link href="/initiatives" className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
                        Initiatives
                    </Link>
                    <Link href="/causes" className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
                        Causes
                    </Link>
                    <Link href="/contact" className="text-sm font-medium text-gray-700 hover:text-primary transition-colors">
                        Contact
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link
                        href="https://docs.google.com/forms/d/e/1FAIpQLSdeeC0EsZvYVps9Qvl4arRLRpYp_W4KryNefIDfHefG-joPbA/viewform?usp=header"
                        target="_blank"
                        className="rounded-full bg-black px-6 py-2.5 text-sm font-medium text-white transition-transform hover:scale-105 hover:bg-gray-800 active:scale-95"
                    >
                        Apply Now
                    </Link>
                </div>
            </div>
        </nav>
    );
}
