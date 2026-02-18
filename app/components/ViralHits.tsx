"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const viralItems = [
    {
        id: 1,
        name: "The Psyduck Pudding",
        tag: "Cutest in Chennai 🐥",
        desc: "Our iconic character pudding that broke the internet. A creamy, dreamy delight that wobbles with every spoon.",
        color: "bg-bakery-yellow",
        accent: "text-brown-ganache",
        img: "https://images.unsplash.com/photo-1563729784474-d779b95f4bc4?q=80&w=800&auto=format&fit=crop", // Placeholder
    },
    {
        id: 2,
        name: "Kinder Cake",
        tag: "Chennai's First Ever 🎂",
        desc: "The first-ever Kinder-inspired layered cake in Chennai. Rich, indulgent, and unforgettable.",
        color: "bg-white",
        accent: "text-bakery-caramel",
        img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop", // Placeholder
    },
    {
        id: 3,
        name: "Signature Tarts",
        tag: "Pure Chocolatey Bliss 🍫",
        desc: "Buttery tart shells filled with velvety chocolate ganache. Every bite is a story waiting to be told.",
        color: "bg-brown-ganache",
        accent: "text-bakery-gold",
        img: "https://images.unsplash.com/photo-1549551478-f642438531cc?q=80&w=800&auto=format&fit=crop", // Placeholder
    },
];

export default function ViralHits() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef });
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);

    return (
        <section ref={targetRef} className="relative h-[200vh] bg-cream-warm">
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

                {/* Section Heading */}
                <div className="absolute top-10 w-full text-center z-10 px-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-serif font-bold text-brown-ganache mb-2"
                    >
                        Our Viral Creations
                    </motion.h2>
                    <p className="text-brown-mocha italic font-medium">Scroll to explore the magic →</p>
                </div>

                {/* Horizontal Scroll Container */}
                <motion.div style={{ x }} className="flex gap-8 px-12 md:px-32 w-max items-center h-[70vh]">
                    {viralItems.map((item) => (
                        <div
                            key={item.id}
                            className={`relative w-[85vw] md:w-[60vw] lg:w-[40vw] h-[60vh] md:h-[70vh] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500 group flex-shrink-0 border border-bakery-gold/20 bg-white`}
                        >
                            {/* Image Half */}
                            <div className="h-3/5 w-full relative overflow-hidden">
                                <Image
                                    src={item.img}
                                    alt={item.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${item.color === 'bg-brown-ganache' ? 'bg-bakery-gold text-brown-ganache' : 'bg-brown-ganache/90 text-cream-vanilla'}`}>
                                    {item.tag}
                                </div>
                            </div>

                            {/* Content Half */}
                            <div className="h-2/5 p-8 flex flex-col justify-between bg-white relative z-10">
                                <div>
                                    <h3 className="text-3xl font-serif font-bold text-brown-ganache mb-3">{item.name}</h3>
                                    <p className="text-brown-mocha md:text-lg leading-relaxed font-light">{item.desc}</p>
                                </div>
                                <button className={`mt-4 self-start px-6 py-2 rounded-full border border-bakery-caramel text-bakery-caramel font-medium hover:bg-bakery-caramel hover:text-white transition-all duration-300`}>
                                    Order Now
                                </button>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
