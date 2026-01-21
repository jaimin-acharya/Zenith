"use client";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

export default function OrderStatusPage() {
    return (
        <div className="container mx-auto px-6 py-24 min-h-screen flex flex-col items-center justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-xl w-full text-center"
            >
                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Order Status</h1>
                <p className="text-xl text-white/60 mb-12">Enter your order details to track your shipment.</p>

                <form className="space-y-6 text-left" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label className="block text-sm font-medium text-white/80 mb-2 uppercase tracking-wider">Order Number</label>
                        <input
                            type="text"
                            placeholder="e.g. ZX-88219"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/30 transition-colors"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-white/80 mb-2 uppercase tracking-wider">Email Address</label>
                        <input
                            type="email"
                            placeholder="name@example.com"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/30 transition-colors"
                        />
                    </div>

                    <button className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest rounded-xl hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 mt-8">
                        <span>Track Order</span>
                        <Search size={18} />
                    </button>
                </form>

                <p className="mt-8 text-sm text-white/40">
                    Need help? <a href="/contact" className="text-white hover:underline">Contact Support</a>
                </p>
            </motion.div>
        </div>
    );
}
