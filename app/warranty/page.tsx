"use client";
import { ShieldCheck, Clock, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function WarrantyPage() {
    const benefits = [
        {
            icon: Clock,
            title: "2-Year Coverage",
            desc: "Comprehensive protection against manufacturing defects for two full years from the date of purchase."
        },
        {
            icon: RefreshCw,
            title: "Hassle-Free Replacements",
            desc: "If we can't fix it, we'll replace it. Our expedited process ensures you aren't without your music for long."
        },
        {
            icon: ShieldCheck,
            title: "Global Support",
            desc: "Valid worldwide. Wherever you travel, your Zenith X support travels with you."
        }
    ];

    return (
        <div className="container mx-auto px-6 py-24 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Warranty</h1>
                    <p className="text-xl text-white/60">We stand by our precision engineering.</p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 mb-24">
                    {benefits.map((benefit, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <benefit.icon size={32} className="mb-6 opacity-80" />
                            <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                            <p className="text-white/60 leading-relaxed text-sm">{benefit.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="border-t border-white/10 pt-16"
                >
                    <h2 className="text-3xl font-bold mb-8">Make a Claim</h2>
                    <div className="prose prose-invert max-w-none text-white/70">
                        <p className="mb-6">
                            To start a warranty claim, please have your serial number and proof of purchase ready. Our support team will guide you through the diagnostic process.
                        </p>
                        <div className="bg-neutral-900 p-8 rounded-2xl border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div>
                                <h4 className="text-white font-bold text-lg mb-1">Standard Support</h4>
                                <p className="text-sm">Response within 24 hours</p>
                            </div>
                            <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-colors">
                                Start Claim
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
