export default function FAQPage() {
    return (
        <div className="container mx-auto px-6 max-w-3xl py-24">
            <h1 className="text-5xl font-bold mb-12 tracking-tight">FAQ</h1>

            <div className="space-y-8">
                <QA
                    q="When will my preorder ship?"
                    a="Preorders for Batch 1 are estimated to ship in March 2026. You will receive regular updates via email regarding production status."
                />
                <QA
                    q="Does Zenith X support multipoint connection?"
                    a="Yes, Zenith X can connect to up to 3 devices simultaneously, allowing you to seamlessly switch between your laptop, phone, and tablet."
                />
                <QA
                    q="Is the battery user-replaceable?"
                    a="While the battery is designed to last for years of daily use, it can be replaced by our authorized service centers to extend the product's lifespan."
                />
                <QA
                    q="What codecs are supported?"
                    a="We support LDAC, aptX Lossless, AAC, and SBC to ensure the highest quality audio regardless of your source device."
                />
                <QA
                    q="Do you ship internationally?"
                    a="Yes, we ship to over 150 countries worldwide. Shipping costs and taxes are calculated at checkout."
                />
            </div>
        </div>
    );
}

function QA({ q, a }: { q: string, a: string }) {
    return (
        <div className="border-b border-white/10 pb-8 last:border-0">
            <h3 className="text-xl font-semibold mb-3 text-white/90">{q}</h3>
            <p className="text-white/60 leading-relaxed text-lg">{a}</p>
        </div>
    )
}
