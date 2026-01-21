export default function ContactPage() {
    return (
        <div className="container mx-auto px-6 max-w-2xl py-24">
            <h1 className="text-5xl font-bold mb-8 tracking-tight">Contact Us</h1>
            <p className="text-white/60 text-lg mb-12">
                Have questions about Zenith X? Our support team is here to help.
            </p>

            <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm uppercase tracking-wider text-white/40">Name</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="Jane Doe" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm uppercase tracking-wider text-white/40">Email</label>
                        <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="jane@example.com" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm uppercase tracking-wider text-white/40">Subject</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-white/40 transition-colors appearance-none">
                        <option>General Inquiry</option>
                        <option>Order Support</option>
                        <option>Warranty Claim</option>
                        <option>Press</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm uppercase tracking-wider text-white/40">Message</label>
                    <textarea className="w-full bg-white/5 border border-white/10 rounded-lg p-4 h-40 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="How can we help?" />
                </div>

                <button className="w-full bg-white text-black font-bold py-4 rounded-full hover:bg-neutral-200 transition-colors uppercase tracking-widest">
                    Send Message
                </button>
            </form>

            <div className="mt-16 pt-16 border-t border-white/10 text-center text-white/40">
                <p>You can also email us directly at <a href="mailto:support@zenithx.com" className="text-white underline">support@zenithx.com</a></p>
            </div>
        </div>
    );
}
