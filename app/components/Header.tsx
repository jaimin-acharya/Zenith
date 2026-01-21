"use client";

import React, { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";

export default function Header() {
    const [hidden, setHidden] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();
    const [lastY, setLastY] = useState(0);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup function to ensure scroll is restored if component unmounts
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    // Hide header on scroll down, show on scroll up
    useMotionValueEvent(scrollY, "change", (latest) => {
        const diff = latest - lastY;
        if (Math.abs(diff) > 50) {
            setHidden(diff > 0 && latest > 100);
            setLastY(latest);
        }
    });

    return (
        <motion.header
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 md:py-6 text-white"
        >
            {/* Mobile Menu Overlay */}
            <motion.div
                initial="closed"
                animate={mobileMenuOpen ? "open" : "closed"}
                variants={{
                    open: {
                        opacity: 1,
                        pointerEvents: "auto",
                        transition: {
                            staggerChildren: 0.1,
                            delayChildren: 0.2
                        }
                    },
                    closed: {
                        opacity: 0,
                        pointerEvents: "none",
                        transition: {
                            staggerChildren: 0.05,
                            staggerDirection: -1,
                            when: "afterChildren"
                        }
                    }
                }}
                className="fixed inset-0 bg-[#050505] z-40 flex flex-col items-center justify-center md:hidden"
            >
                <div className="flex flex-col items-center gap-8 text-3xl font-light tracking-widest uppercase">
                    <MobileMenuItem>
                        <Link href="/" onClick={() => setMobileMenuOpen(false)}>Experience</Link>
                    </MobileMenuItem>
                    <MobileMenuItem>
                        <Link href="/specs" onClick={() => setMobileMenuOpen(false)}>Specs</Link>
                    </MobileMenuItem>
                    <MobileMenuItem>
                        <Link href="/reviews" onClick={() => setMobileMenuOpen(false)}>Reviews</Link>
                    </MobileMenuItem>
                    <MobileMenuItem>
                        <Link href="/accessories" onClick={() => setMobileMenuOpen(false)}>Accessories</Link>
                    </MobileMenuItem>

                    <motion.div
                        variants={{ open: { scaleX: 1, opacity: 1 }, closed: { scaleX: 0, opacity: 0 } }}
                        className="w-12 h-[1px] bg-white/20 my-4"
                    />

                    <MobileMenuItem>
                        <Link href="/preorder" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 text-xl font-bold">
                            <span>Pre-order</span>
                            <div className="bg-white text-black p-3 rounded-full">
                                <ShoppingBag size={20} />
                            </div>
                        </Link>
                    </MobileMenuItem>
                </div>
            </motion.div>

            <nav className="flex items-center justify-between mix-blend-difference relative z-50">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold tracking-tighter uppercase relative z-50">
                    Zenith  <span className="font-light opacity-70">X</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase opacity-80">
                    <Link href="/" className="hover:opacity-100 transition-opacity">Experience</Link>
                    <Link href="/specs" className="hover:opacity-100 transition-opacity">Specs</Link>
                    <Link href="/reviews" className="hover:opacity-100 transition-opacity">Reviews</Link>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6 relative z-50">
                    <Link href="/preorder" className="hidden md:flex items-center gap-2 group">
                        <span className="text-sm font-medium uppercase group-hover:underline underline-offset-4">Pre-order</span>
                        <div className="bg-white text-black p-2 rounded-full transition-transform group-hover:scale-110">
                            <ShoppingBag size={18} />
                        </div>
                    </Link>

                    <button className="md:hidden" onClick={() => {
                        setHidden(false);
                        setMobileMenuOpen(!mobileMenuOpen);
                    }}>
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>
        </motion.header>
    );
}

function MobileMenuItem({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            variants={{
                open: { y: 0, opacity: 1 },
                closed: { y: 40, opacity: 0 }
            }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="hover:text-white/60 transition-colors"
        >
            {children}
        </motion.div>
    )
}
