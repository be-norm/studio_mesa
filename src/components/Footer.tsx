import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-charcoal text-cream py-16">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
                <div>
                    <h3 className="text-2xl font-serif font-bold tracking-widest mb-6">STUDIO MESA</h3>
                    <p className="text-taupe max-w-xs">
                        Creating interiors that feel as good as they look. Based in Los Angeles & Hudson Valley.
                    </p>
                </div>

                <div>
                    <h4 className="text-sm uppercase tracking-widest mb-6 text-taupe">Explore</h4>
                    <ul className="space-y-4">
                        <li>
                            <Link href="/projects" className="hover:text-taupe transition-colors">
                                Projects
                            </Link>
                        </li>
                        <li>
                            <Link href="/services" className="hover:text-taupe transition-colors">
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:text-taupe transition-colors">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm uppercase tracking-widest mb-6 text-taupe">Connect</h4>
                    <ul className="space-y-4">
                        <li>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-taupe transition-colors">
                                Instagram
                            </a>
                        </li>
                        <li>
                            <a href="mailto:hello@studiomesadesign.com" className="hover:text-taupe transition-colors">
                                Email Us
                            </a>
                        </li>
                    </ul>
                    <div className="mt-8">
                        <p className="text-xs text-taupe mb-2">© {new Date().getFullYear()} Studio Mesa Design</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
