import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-white" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">Footer</h2>
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                        <Link href="/" className="text-2xl font-bold text-gray-900">
                            Kindly<span className="text-primary">.</span>
                        </Link>
                        <p className="text-sm leading-6 text-gray-600">
                            Making a positive impact through targeted donations and community-driven initiatives.
                        </p>
                        <div className="flex space-x-6">
                            {/* Social links would go here */}
                        </div>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-gray-900">Quick Links</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li>
                                        <Link href="/" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Home</Link>
                                    </li>
                                    <li>
                                        <Link href="/about" className="text-sm leading-6 text-gray-600 hover:text-gray-900">About Us</Link>
                                    </li>
                                    <li>
                                        <Link href="/initiatives" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Initiatives</Link>
                                    </li>
                                    <li>
                                        <Link href="/causes" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Causes</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-gray-900">Legal</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li>
                                        <Link href="/terms" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Terms & Conditions</Link>
                                    </li>
                                    <li>
                                        <Link href="/privacy" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Privacy Policy</Link>
                                    </li>
                                    <li>
                                        <Link href="/refunds" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Cancellations & Refunds</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-1 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-gray-900">Contact Us</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li className="text-sm leading-6 text-gray-600">
                                        Om Sainath Co-Op Hsg Society Ltd<br />
                                        Flat No. 1:3, Building No A-4<br />
                                        Sector 10, Kalamboli<br />
                                        Navi Mumbai, Maharashtra 410218
                                    </li>
                                    <li>
                                        <a href="mailto:contact@kindly.club" className="text-sm leading-6 text-gray-600 hover:text-gray-900">
                                            contact@kindly.club
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-gray-900/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-gray-500">
                        &copy; 2025 Kindly. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
