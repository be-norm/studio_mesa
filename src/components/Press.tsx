"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const pressItems = [
    {
        name: "Architectural Digest",
        link: "https://www.architecturaldigest.com/story/most-popular-interior-design-styles",
    },
    {
        name: "House Beautiful",
        link: "https://www.housebeautiful.com/shopping/home-accessories/g60076255/shop-and-tell-designers-favorite-affordable-home-decor-brands/",
    },
    {
        name: "Modern Luxury",
        link: "https://www.modernluxury.com/studio-mesa-rancho-santa-fe/",
    },
    {
        name: "Homes & Gardens",
        link: "https://www.homesandgardens.com/kitchens/things-that-could-devalue-your-kitchen",
    },
    {
        name: "5280 Magazine",
        link: "https://www.5280.com/a-local-designers-top-4-tips-for-surviving-a-home-renovation/",
    },
    {
        name: "Denver Life",
        link: "https://www.denverlifemagazine.com/studio-mesa-transforms-an-outdated-evergreen-mountain-home/",
    },
];

export function Press() {
    return (
        <section className="py-16 bg-cream border-t border-beige overflow-hidden">
            <div className="container mx-auto px-6 mb-10 text-center">
                <h2 className="text-sm uppercase tracking-widest text-taupe">As Seen In</h2>
            </div>

            <div className="relative flex overflow-hidden group">
                <motion.div
                    className="flex space-x-16 whitespace-nowrap"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
                >
                    {[...pressItems, ...pressItems].map((item, index) => (
                        <Link
                            key={index}
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-2xl md:text-3xl font-serif text-charcoal/60 hover:text-charcoal transition-colors flex items-center"
                        >
                            {item.name}
                        </Link>
                    ))}
                </motion.div>

                {/* Gradient Fade Edges */}
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />
            </div>
        </section>
    );
}
