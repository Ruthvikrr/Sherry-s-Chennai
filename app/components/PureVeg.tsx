"use client";

import { motion } from "framer-motion";
import { Leaf, Heart, Star } from "lucide-react";

export default function PureVeg() {
    return (
        <section className="py-24 px-4 md:px-12 bg-cream-vanilla relative overflow-hidden">
            {/* Decorative Dividers */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-bakery-gold to-transparent opacity-40" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-bakery-gold to-transparent opacity-40" />

            <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="inline-block"
                >
                    <div className="flex flex-col items-center gap-4">
                        <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ repeat: Infinity, duration: 3, padding: 10 }}
                            className="p-6 rounded-full bg-veg-green/10 border-2 border-veg-green text-veg-green"
                        >
                            <Leaf className="w-12 h-12" />
                        </motion.div>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-veg-green drop-shadow-sm">
                            100% Eggless & Pure Veg
                        </h2>
                    </div>
                </motion.div>

                <p className="text-xl text-brown-mocha/80 font-serif italic max-w-2xl mx-auto leading-relaxed">
                    "Every creation at Sherry's is crafted with pure vegetarian ingredients. No compromise, ever. Just pure, unadulterated <span className="text-bakery-caramel not-italic font-bold">soul.</span>"
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                    {[
                        { icon: Leaf, title: "Pure Ingredients", desc: "Sourced fresh daily." },
                        { icon: Heart, title: "Made with Love", desc: "Handcrafted perfection." },
                        { icon: Star, title: "Premium Quality", desc: "Only the finest chocolate." }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="p-6 rounded-2xl bg-white border border-bakery-gold/10 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <feature.icon className="w-8 h-8 mx-auto text-bakery-gold mb-4 stroke-[1.5]" />
                            <h3 className="font-serif font-bold text-lg text-brown-ganache mb-1">{feature.title}</h3>
                            <p className="text-sm text-brown-mocha">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
