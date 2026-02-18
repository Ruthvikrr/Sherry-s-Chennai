"use client";

import { MapPin, Clock, Phone, Navigation } from "lucide-react";

export default function Location() {
    return (
        <section className="py-20 px-4 md:px-12 bg-cream-warm border-t border-bakery-gold/10">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-brown-ganache mb-4">Come Find Us</h2>
                    <p className="text-brown-mocha italic">We're waiting to serve you warmth.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
                    {/* Map Card */}
                    <div className="h-[400px] w-full bg-bakery-gold/10 rounded-2xl overflow-hidden shadow-lg border-4 border-white transform hover:rotate-1 transition-transform duration-500">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15545.698748375932!2d80.2090117!3d13.0826802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265f403993333%3A0x6b6e4e5428236dcd!2sAnna%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1716999999999!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                        />
                    </div>

                    {/* Details Card */}
                    <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-bakery-gold/20 flex flex-col justify-center h-full space-y-8">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-bakery-caramel mt-1 shrink-0" />
                                <div>
                                    <h3 className="font-serif font-bold text-xl text-brown-ganache">Main Store</h3>
                                    <p className="text-brown-mocha mt-1">Anna Nagar, Chennai</p>
                                    <p className="text-sm text-brown-mocha/70 italic mt-1">Outside Fresh 2 Day Supermarket</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Clock className="w-6 h-6 text-bakery-caramel mt-1 shrink-0" />
                                <div>
                                    <h3 className="font-serif font-bold text-xl text-brown-ganache">Opening Hours</h3>
                                    <p className="text-brown-mocha mt-1">Daily: 11:00 AM – 10:00 PM</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-bakery-caramel mt-1 shrink-0" />
                                <div>
                                    <h3 className="font-serif font-bold text-xl text-brown-ganache">Contact</h3>
                                    <p className="text-brown-mocha mt-1">+91 98765 43210</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4 pt-4">
                            <button className="w-full py-4 bg-bakery-caramel hover:bg-bakery-toffee text-white font-medium rounded-full shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.02]">
                                <Navigation className="w-5 h-5" />
                                Get Directions
                            </button>
                            <button className="w-full py-4 bg-white border-2 border-green-500 text-green-600 font-medium rounded-full hover:bg-green-50 flex items-center justify-center gap-2 transition-all">
                                WhatsApp Order
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
