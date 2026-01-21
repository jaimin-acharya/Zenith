import { Layers, Battery, Globe, ShieldCheck, Zap, Mic, Wind, Cloud } from "lucide-react";

export default function FeaturesPage() {
    return (
        <div className="container mx-auto px-6 py-24">
            <h1 className="text-5xl md:text-7xl font-bold mb-16 text-center tracking-tight">Features</h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <FeatureCard
                    icon={<Layers />}
                    title="Active Noise Cancellation"
                    desc="Adaptive hybrid ANC eliminates background noise up to 45dB."
                />
                <FeatureCard
                    icon={<Battery />}
                    title="40-Hour Battery"
                    desc="Listen for weeks on a single charge. 15-min charge gives 5 hours."
                />
                <FeatureCard
                    icon={<Globe />}
                    title="Spatial Audio"
                    desc="Dynamic head tracking puts you in the center of the soundstage."
                />
                <FeatureCard
                    icon={<ShieldCheck />}
                    title="Titanium Build"
                    desc="Aerospace-grade materials for durability and lightweight comfort."
                />
                <FeatureCard
                    icon={<Zap />}
                    title="Zero Latency"
                    desc="Custom wireless protocol for gaming and professional monitoring."
                />
                <FeatureCard
                    icon={<Mic />}
                    title="Studio Mics"
                    desc="Beamforming microphones isolate your voice for crystal clear calls."
                />
                <FeatureCard
                    icon={<Wind />}
                    title="Breathable Pads"
                    desc="Cooling gel-infused memory foam for all-day wearability."
                />
                <FeatureCard
                    icon={<Cloud />}
                    title="Cloud Sync"
                    desc="EQ settings persist across all your devices instantaneously."
                />
            </div>
        </div>
    );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-all hover:-translate-y-1">
            <div className="mb-6 text-white/80">{icon}</div>
            <h3 className="text-xl font-bold mb-3 text-white/90">{title}</h3>
            <p className="text-white/60 leading-relaxed">{desc}</p>
        </div>
    )
}
