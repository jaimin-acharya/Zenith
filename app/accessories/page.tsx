"use client";
import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import "./swiper-custom.css"; // We'll create this for custom bullet styles

const accessories = [
    {
        name: "Velvet Earpads",
        price: "$49.00",
        desc: "Premium memory foam wrapped in breathable velvet for extended listening sessions.",
        gradient: "from-purple-900/40 to-blue-900/40",
        image: "/velvet_earpads.png"
    },
    {
        name: "Titanium Stand",
        price: "$89.00",
        desc: "Minimalist aluminum and titanium construction to display your Zenith X.",
        gradient: "from-neutral-800 to-neutral-900",
        image: "/titanium_stand.png"
    },
    {
        name: "Hard Shell Case",
        price: "$59.00",
        desc: "Minimalist aluminum and titanium construction. Water-resistant, crush-proof protection for travel.",
        gradient: "from-zinc-800 to-zinc-900",
        image: "/hardshell_case.png"
    },
    {
        name: "Lossless Audio Cable",
        price: "$29.00",
        desc: "1.5m braided oxygen-free copper cable for zero-latency analog listening.",
        gradient: "from-emerald-900/40 to-teal-900/40",
        image: "/audio_cable.png"
    }
];

export default function AccessoriesPage() {
    return (
        <div className="container mx-auto px-6 py-24">
            <div className="text-center max-w-2xl mx-auto mb-20">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Accessories</h1>
                <p className="text-xl text-white/60">Enhance your listening experience with precision-crafted add-ons.</p>
            </div>

            <div className="w-full">
                <Swiper
                    modules={[Pagination, Navigation]}
                    spaceBetween={30}
                    slidesPerView={1}
                    pagination={{ clickable: true, dynamicBullets: true }}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="pb-20" // Space for pagination
                >
                    {accessories.map((item, i) => (
                        <SwiperSlide key={i} className="h-auto">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="group/card flex flex-col h-full overflow-hidden rounded-[2rem] bg-[#111] border border-white/5 hover:border-white/10 transition-all duration-500"
                            >
                                {/* Image Container - Full Bleed */}
                                <div className="relative aspect-square w-full overflow-hidden bg-white/5">
                                    {/* Hover Scale Wrapper */}
                                    <div className="w-full h-full group-hover/card:scale-105 transition-transform duration-700 ease-out">
                                        <motion.img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover opacity-90 group-hover/card:opacity-100 transition-opacity"
                                            initial={{ opacity: 0, scale: 1.1 }}
                                            whileInView={{ opacity: 0.9, scale: 1 }}
                                            transition={{ duration: 0.8 }}
                                            layoutId={`img-${i}`} // Optimization for smoothness
                                        />
                                    </div>

                                    {/* Gradient Overlay for Text Readability/Blending */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-80" />
                                </div>

                                {/* Content */}
                                <div className="p-8 flex flex-col flex-grow relative z-20 -mt-12 bg-gradient-to-t from-[#111] from-50% to-transparent">
                                    <div className="mb-auto">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-2xl font-bold text-white group-hover/card:text-white/90">{item.name}</h3>
                                            <span className="text-lg font-medium text-white/90">{item.price}</span>
                                        </div>
                                        <p className="text-white/50 text-sm leading-relaxed mb-6">{item.desc}</p>
                                    </div>

                                    <button className="w-full py-4 rounded-xl bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2">
                                        <span>Add to Cart</span>
                                        <ShoppingBag size={14} />
                                    </button>
                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}
