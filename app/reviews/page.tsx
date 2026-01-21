"use client";
import { Star } from "lucide-react";

const reviews = [
    {
        name: "Alex M.",
        role: "Sound Engineer",
        text: "The clarity is unmatched. I hear details in my own mixes I've never noticed before. Zenith X is the new benchmark.",
        rating: 5,
    },
    {
        name: "Sarah J.",
        role: "Tech Reviewer",
        text: "Minimalist design meets maximalist sound. The scrollytelling intro sold me, but the daily performance kept me.",
        rating: 5,
    },
    {
        name: "David K.",
        role: "Audiophile",
        text: "Finally, wireless headphones that don't compromise on soundstage. The titanium drivers really make a difference.",
        rating: 5,
    },
    {
        name: "Emily R.",
        role: "Music Producer",
        text: "Incredibly comfortable for long studio sessions. The battery life is actually 40 hours as advertised.",
        rating: 4,
    }
];

export default function ReviewsPage() {
    return (
        <div className="container mx-auto px-6 max-w-5xl py-24">
            <div className="text-center mb-20">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Reviews</h1>
                <p className="text-xl text-white/60">Trusted by professionals and audiophiles worldwide.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {reviews.map((review, i) => (
                    <div key={i} className="bg-white/5 p-8 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                        <div className="flex gap-1 mb-4 text-[#bf9b30]">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-white/20"} />
                            ))}
                        </div>
                        <p className="text-lg md:text-xl font-light leading-relaxed mb-6">"{review.text}"</p>
                        <div>
                            <div className="font-semibold text-white/90">{review.name}</div>
                            <div className="text-sm text-white/40 uppercase tracking-wide">{review.role}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
