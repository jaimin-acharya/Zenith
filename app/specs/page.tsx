export default function SpecsPage() {
    return (
        <div className="container mx-auto px-6 max-w-4xl py-24">
            <h1 className="text-5xl md:text-7xl font-bold mb-12 tracking-tight">Specifications</h1>

            <div className="grid gap-12">
                <SpecSection title="Audio">
                    <SpecItem label="Driver Type" value="50mm Custom Titanium" />
                    <SpecItem label="Frequency Response" value="4Hz - 40,000Hz" />
                    <SpecItem label="Impedance" value="32 Ohms" />
                    <SpecItem label="Sensitivity" value="105dB SPL/1mW @ 1kHz" />
                </SpecSection>

                <SpecSection title="Connectivity">
                    <SpecItem label="Wireless" value="Bluetooth 5.4" />
                    <SpecItem label="Codecs" value="LDAC, aptX Lossless, AAC, SBC" />
                    <SpecItem label="Range" value="Up to 30 meters" />
                    <SpecItem label="Multi-point" value="Yes, up to 3 devices" />
                </SpecSection>

                <SpecSection title="Battery">
                    <SpecItem label="Playback Time" value="40 Hours (ANC On)" />
                    <SpecItem label="Charging Time" value="2 Hours (0-100%)" />
                    <SpecItem label="Quick Charge" value="15 mins for 5 hours" />
                    <SpecItem label="Port" value="USB-C" />
                </SpecSection>

                <SpecSection title="Dimensions & Weight">
                    <SpecItem label="Weight" value="280g" />
                    <SpecItem label="Earpads" value="Memory Foam & Protein Leather" />
                    <SpecItem label="Structure" value="Aluminum & Magnesium Alloy" />
                </SpecSection>
            </div>
        </div>
    );
}

function SpecSection({ title, children }: { title: string, children: React.ReactNode }) {
    return (
        <div className="border-t border-white/10 pt-8">
            <h3 className="text-2xl font-semibold mb-6 text-white/80">{title}</h3>
            <div className="grid md:grid-cols-2 gap-y-4 gap-x-12">
                {children}
            </div>
        </div>
    )
}

function SpecItem({ label, value }: { label: string, value: string }) {
    return (
        <div className="flex justify-between md:block">
            <dt className="text-white/40 text-sm uppercase tracking-wider mb-1">{label}</dt>
            <dd className="text-lg font-medium text-white/90">{value}</dd>
        </div>
    )
}
