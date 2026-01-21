"use client";

import React from "react";
import { motion } from "framer-motion";
import { Battery, Bluetooth, Cpu, Layers, Music, ShieldCheck, Zap, Globe } from "lucide-react";

const bentoItems = [
    {
        title: "Active Noise Cancellation",
        description: "Silence the world. Immerse in pure audio.",
        icon: <Layers className="w-6 h-6" />,
        colSpan: "col-span-12 md:col-span-8",
        bg: "bg-neutral-900/50",
        hasGradient: true,
    },
    {
        title: "40h Playtime",
        description: "All day. All night.",
        icon: <Battery className="w-6 h-6" />,
        colSpan: "col-span-6 md:col-span-4",
        bg: "bg-neutral-900",
    },
    {
        title: "Spatial Audio",
        description: "360° soundstage tracking.",
        icon: <Globe className="w-6 h-6" />,
        colSpan: "col-span-6 md:col-span-4",
        bg: "bg-neutral-800",
    },
    {
        title: "Titanium Build",
        description: "Aerospace-grade durability.",
        icon: <ShieldCheck className="w-6 h-6" />,
        colSpan: "col-span-6 md:col-span-4",
        bg: "bg-neutral-900",
    },
    {
        title: "Instant Pair",
        description: "Seamless connection across devices.",
        icon: <Zap className="w-6 h-6" />,
        colSpan: "col-span-12 md:col-span-4",
        bg: "bg-neutral-900/80",
    },
];

export default function BentoGrid() {
    return (
        <section className="py-32 px-6 bg-[#050505] text-white">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Unmatched Performance</h2>
                    <p className="text-white/60 text-lg max-w-2xl mx-auto">
                        Designed for audiophiles who demand perfection in every note, every material, and every interaction.
                    </p>
                </motion.div>

                <div className="grid grid-cols-12 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
                    {bentoItems.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative overflow-hidden rounded-3xl p-8 flex flex-col justify-between border border-white/5 hover:border-white/10 transition-colors group ${item.colSpan} ${item.bg}`}
                        >
                            {item.hasGradient && (
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
                            )}

                            <div className="relative z-10 text-white/40 group-hover:text-white transition-colors">
                                {item.icon}
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
                                <p className="text-white/60 text-sm md:text-base">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
