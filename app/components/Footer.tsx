"use client";

import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-brown-ganache text-cream-vanilla py-12 border-t border-bakery-gold/20">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">

                {/* Brand */}
                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-serif font-bold italic text-bakery-gold mb-2">Sherry's Chennai</h2>
                    <p className="text-sm opacity-70 font-light tracking-wide">Every dessert tells a tale.</p>
                </div>

                {/* Socials */}
                <div className="flex gap-6">
                    <a href="#" className="hover:text-bakery-gold transition-colors p-2 rounded-full hover:bg-white/5"><Instagram className="w-5 h-5" /></a>
                    <a href="#" className="hover:text-bakery-gold transition-colors p-2 rounded-full hover:bg-white/5"><Facebook className="w-5 h-5" /></a>
                    <a href="#" className="hover:text-bakery-gold transition-colors p-2 rounded-full hover:bg-white/5"><Twitter className="w-5 h-5" /></a>
                </div>

                {/* Legal */}
                <div className="text-center md:text-right text-xs opacity-50 font-sans">
                    <p>© {new Date().getFullYear()} Sherry's Chennai. All rights reserved.</p>
                    <p className="mt-1">100% Pure Veg & Eggless 🌿</p>
                </div>
            </div>
        </footer>
    );
}
