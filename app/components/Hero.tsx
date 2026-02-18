"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    const { scrollY } = useScroll();
    const yRange = useTransform(scrollY, [0, 500], [0, 200]);
    const opacityRange = useTransform(scrollY, [0, 400], [1, 0]);

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background with Slow-Mo Concept (using generated placeholder for now) */}
            <motion.div
                style={{ y: yRange, opacity: opacityRange }}
                className="absolute inset-0 z-0 bg-brown-ganache"
            >
                <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay for text readability */}
                {/* Placeholder for Video/Image */}
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2689&auto=format&fit=crop')] bg-cover bg-center animate-pulse-slow" />
            </motion.div>

            {/* Hero Content */}
            <div className="relative z-20 text-center px-4 max-w-4xl mx-auto space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-cream-vanilla leading-tight drop-shadow-lg">
                        Where every dessert <br />
                        <span className="italic text-bakery-gold">tells a tale.</span>
                    </h1>
                </motion.div>

                <motion.p
                    className="text-lg md:text-2xl font-sans text-cream-warm/90 tracking-wide font-light"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    Freshly baked. <span className="font-serif italic text-bakery-yellow">Soulfully</span> made.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                >
                    <button className="px-8 py-4 bg-bakery-caramel hover:bg-bakery-toffee text-white font-medium rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 tracking-wide">
                        Explore Our Creations
                    </button>
                    <button className="px-8 py-4 border-2 border-bakery-gold/50 hover:border-bakery-gold text-cream-vanilla hover:bg-bakery-gold/10 font-medium rounded-full transition-all duration-300 flex items-center gap-2 backdrop-blur-sm">
                        <MapPin className="w-5 h-5" />
                        Get Directions
                    </button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-bakery-gold"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <ArrowDown className="w-8 h-8 stroke-[1.5]" />
            </motion.div>
        </section>
    );
}
