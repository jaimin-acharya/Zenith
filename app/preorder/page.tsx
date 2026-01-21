"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { motion, LayoutGroup as SwitchLayoutGroup } from "framer-motion";

export default function PreorderPage() {
    const [selectedColor, setSelectedColor] = useState("midknight");

    return (
        <div className="container mx-auto px-6 max-w-6xl py-12 md:py-24">
            <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">

                {/* Placeholder for Product Image - Using CSS shape or we could use one of the frames */}
                {/* Product Display */}
                <div className="relative aspect-square rounded-[2.5rem] overflow-hidden group border border-white/5">
                    {/* Dynamic Background Gradient */}
                    <div
                        className={`absolute inset-0 transition-colors duration-700 ease-in-out ${selectedColor === 'midknight'
                            ? 'bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-950 to-black'
                            : 'bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-100 via-gray-200 to-gray-300'
                            }`}
                    />

                    {/* Huge Watermark Text */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className={`text-[12rem] md:text-[15rem] font-bold tracking-tighter leading-none transition-colors duration-700 select-none ${selectedColor === 'midknight' ? 'text-white/[0.02]' : 'text-black/[0.03]'
                            }`}>
                            ZENITH
                        </span>
                    </div>

                    {/* Floating Product Image */}
                    <SwitchLayoutGroup>
                        <div className="relative z-10 w-full h-full flex items-center justify-center p-12">
                            {selectedColor === 'midknight' ? (
                                <motion.img
                                    key="midknight-img"
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                    src="/img1.jpeg"
                                    alt="Zenith X Headphones"
                                    className="w-full max-w-md object-contain drop-shadow-2xl transform transition-transform duration-700 group-hover:scale-105"
                                />
                            ) : (
                                <motion.div
                                    key="glacier-msg"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5 }}
                                    className="text-center"
                                >
                                    <h3 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-2">Coming Soon</h3>
                                </motion.div>
                            )}

                            {/* Floating Glow for specific color vibes could go here */}
                        </div>
                    </SwitchLayoutGroup>
                </div>

                <div>
                    <div className="mb-2">
                        <span className="text-[#bf9b30] font-medium tracking-wider text-sm uppercase">Limited Batch</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Zenith X</h1>
                    <p className="text-3xl text-white/90 font-light mb-8">$599.00</p>

                    <p className="text-white/60 text-lg mb-12">
                        Secure the first production run. Expect delivery by March 2026.
                        Experience the future of high-fidelity audio.
                    </p>

                    {/* Color Selection */}
                    <div className="mb-12">
                        <span className="block text-sm uppercase tracking-wider text-white/40 mb-4">Color</span>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setSelectedColor("midknight")}
                                className={`w-12 h-12 rounded-full bg-[#111] border-2 flex items-center justify-center transition-all ${selectedColor === "midknight" ? "border-white scale-110" : "border-white/10 hover:border-white/50"}`}
                            >
                                {selectedColor === "midknight" && <Check size={16} className="text-white" />}
                            </button>
                            <button
                                onClick={() => setSelectedColor("glacier")}
                                className={`w-12 h-12 rounded-full bg-[#e5e5e5] border-2 flex items-center justify-center transition-all ${selectedColor === "glacier" ? "border-white scale-110" : "border-white/10 hover:border-white/50"}`}
                            >
                                {selectedColor === "glacier" && <Check size={16} className="text-black" />}
                            </button>
                        </div>
                        <p className="mt-2 text-sm text-white/40 capitalize">{selectedColor === "midknight" ? "Midknight Black" : "Glacier White"}</p>
                    </div>

                    <button className="w-full bg-white text-black text-lg font-bold py-6 rounded-full hover:bg-neutral-200 transition-colors uppercase tracking-widest">
                        Pre-order Now
                    </button>

                    <p className="mt-4 text-center text-xs text-white/30 uppercase tracking-wider">
                        Free Shipping • 2-Year Warranty • 30-Day Return
                    </p>
                </div>
            </div>
        </div>
    );
}
