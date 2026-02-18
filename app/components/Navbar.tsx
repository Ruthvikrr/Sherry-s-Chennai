"use client";

import { motion } from "framer-motion";
import { Menu, MapPin } from "lucide-react";

export default function Navbar() {
    return (
        <motion.nav
            className="fixed w-full z-50 transition-all duration-300 glass-nav"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6 md:px-12">
                {/* Left: Menu */}
                <button className="flex items-center gap-2 hover:text-bakery-gold transition-colors duration-300 text-sm tracking-wide font-medium group">
                    <Menu className="w-5 h-5 stroke-[1.5] group-hover:scale-110 transition-transform" />
                    <span className="hidden sm:inline-block">Full Menu</span>
                </button>

                {/* Center: Logo */}
                <h1 className="text-2xl md:text-3xl font-serif font-bold italic text-bakery-caramel drop-shadow-sm cursor-pointer hover:scale-[1.02] transition-transform">
                    Sherry's Chennai
                </h1>

                {/* Right: Visit/Primary CTA */}
                <button className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full border border-bakery-gold text-bakery-gold hover:bg-bakery-gold hover:text-white transition-all duration-300 text-sm font-medium tracking-wide shadow-sm hover:shadow-md">
                    <MapPin className="w-4 h-4" />
                    Visit Us
                </button>
                <button className="md:hidden p-2 text-bakery-gold">
                    <MapPin className="w-6 h-6" />
                </button>
            </div>
        </motion.nav>
    );
}
