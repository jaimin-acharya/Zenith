"use client";

import React from "react";
import Link from "next/link";
import { Twitter, Instagram, Linkedin, ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#050505] text-white py-24 border-t border-white/5">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-24">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-3xl font-bold tracking-tighter uppercase mb-6">Zenith X</h2>
                        <p className="text-white/40 max-w-sm mb-8">
                            Redefining the auditory experience through precision engineering and sustainable materials.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink icon={<Twitter size={20} />} href="#" />
                            <SocialLink icon={<Instagram size={20} />} href="#" />
                            <SocialLink icon={<Linkedin size={20} />} href="#" />
                        </div>
                    </div>

                    {/* Links 1 */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-6">Product</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/features">Features</FooterLink>
                            <FooterLink href="/specs">Specifications</FooterLink>
                            <FooterLink href="/accessories">Accessories</FooterLink>
                            <FooterLink href="/app-download">App Download</FooterLink>
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-6">Support</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/order-status">Order Status</FooterLink>
                            <FooterLink href="/warranty">Warranty</FooterLink>
                            <FooterLink href="/contact">Contact Us</FooterLink>
                            <FooterLink href="/faq">FAQ</FooterLink>
                        </ul>
                    </div>
                </div>

                <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-white/30 gap-6">
                    <p>© 2026 Zenith X. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ icon, href }: { icon: React.ReactNode, href: string }) {
    return (
        <a
            href={href}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
        >
            {icon}
        </a>
    )
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <li>
            <Link href={href} className="text-white/70 hover:text-white flex items-center gap-1 group transition-colors">
                {children}
                <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
            </Link>
        </li>
    )
}
