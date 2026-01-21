"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent, useSpring, motion } from "framer-motion";

const FRAME_COUNT = 40;

export default function HeadphoneScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load Images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            // Found convention: ezgif-frame-001.jpg
            const indexStr = (i + 1).toString().padStart(3, "0");
            img.src = `/frames/ezgif-frame-${indexStr}.jpg`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setIsLoaded(true);
                }
            };
            img.onerror = () => {
                // Fallback or silent fail - marking as loaded to prevent stuck spinner if few frames miss
                loadedCount++;
                if (loadedCount === FRAME_COUNT) setIsLoaded(true);
            }

            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Map scroll (0-1) to frame index (0-119)
    const currentIndex = useTransform(smoothProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Render logic
    const render = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Handle high-DPI scaling
        const dpr = window.devicePixelRatio || 1;
        // We only set width/height on resize, so just draw here.

        // Clear
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const img = images[index];
        if (!img) return;

        // Safety check: Don't draw if image failed to load
        if (!img.complete || img.naturalWidth === 0) return;

        // Calculate "contain" fit
        // Canvas dimensions are scaled by DPR, so we use logical dimensions for ratio calculation if needed
        // But since we draw to the full buffer, using .width/.height is correct.

        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio); // Cover fit so no black bars

        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.drawImage(
            img,
            0,
            0,
            img.width,
            img.height,
            centerShift_x,
            centerShift_y,
            img.width * ratio,
            img.height * ratio
        );
    };

    // Sync scroll to render
    useMotionValueEvent(currentIndex, "change", (latest) => {
        if (!isLoaded) return;
        const idx = Math.floor(latest);
        requestAnimationFrame(() => render(idx));
    });

    // Handle Resize & Init Render
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                const canvas = canvasRef.current;
                const dpr = window.devicePixelRatio || 1;
                // set actual size in memory (scaled to account for extra pixel density)
                // clientWidth/Height are the display size
                canvas.width = window.innerWidth * dpr;
                canvas.height = window.innerHeight * dpr;

                // Normalize coordinate system to use css pixels
                // ctx.scale(dpr, dpr); // actually better to keep it 1:1 and draw scaled image for max crispness

                // Re-render current frame immediately
                if (isLoaded) {
                    render(Math.floor(currentIndex.get()));
                }
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Initial sizing

        return () => window.removeEventListener("resize", handleResize);
    }, [isLoaded, currentIndex]);


    // Text Animations
    // 0% -> Fade Out by 15%
    const opacity1 = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

    // 30% -> Fade In 25-30, Fade Out 40-45
    const opacity2 = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.25, 0.45], [50, -50]);

    // 60% -> Fade In 55-60, Fade Out 70-75
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.55, 0.75], [50, -50]);

    // 90% -> Fade In 85-90
    const opacity4 = useTransform(scrollYProgress, [0.85, 0.9], [0, 1]);
    const y4 = useTransform(scrollYProgress, [0.85, 1], [50, 0]);


    return (
        <div ref={containerRef} className="relative h-[400vh] bg-[#050505]">

            {/* Sticky Canvas Container */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="block h-full w-full"
                    style={{ width: "100%", height: "100%" }} // Force CSS size
                />

                {/* Loading Spinner */}
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#050505] text-white/50 z-50">
                        <div className="flex flex-col items-center gap-4">
                            <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white"></div>
                            <p className="text-sm tracking-widest uppercase">Loading Experience...</p>
                        </div>
                    </div>
                )}

                {/* Overlays - Positioned absolutely over the sticky container */}
                <div className="absolute inset-0 pointer-events-none">

                    {/* Section 1: Title */}
                    <motion.div
                        style={{ opacity: opacity1, y: y1 }}
                        className="absolute inset-0 flex items-center justify-center p-6"
                    >
                        <div className="text-center mt-[-20vh] md:mt-0"> {/* Shift up slightly on mobile */}
                            <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-white/90 mb-4">Zenith X</h1>
                            <p className="text-xl md:text-2xl text-white/60 tracking-wider font-light">Pure Sound.</p>
                        </div>
                    </motion.div>

                    {/* Section 2: Left */}
                    <motion.div
                        style={{ opacity: opacity2, y: y2 }}
                        className="absolute inset-0 flex items-center md:justify-start justify-center container mx-auto px-6 md:px-24"
                    >
                        <div className="max-w-md text-center md:text-left mt-[30vh] md:mt-0"> {/* Push down on mobile */}
                            <h2 className="text-3xl md:text-6xl font-bold text-white/90 mb-4">Precision Engineering.</h2>
                            <p className="text-lg text-white/60">Every component is machined to micron-level tolerances.</p>
                        </div>
                    </motion.div>

                    {/* Section 3: Right */}
                    <motion.div
                        style={{ opacity: opacity3, y: y3 }}
                        className="absolute inset-0 flex items-center md:justify-end justify-center container mx-auto px-6 md:px-24"
                    >
                        <div className="max-w-md text-center md:text-right mt-[30vh] md:mt-0">
                            <h2 className="text-3xl md:text-6xl font-bold text-white/90 mb-4">Titanium Drivers.</h2>
                            <p className="text-lg text-white/60">50mm drivers designed for unparalleled clarity.</p>
                        </div>
                    </motion.div>

                    {/* Section 4: CTA */}
                    <motion.div
                        style={{ opacity: opacity4, y: y4 }}
                        className="absolute inset-0 flex items-center justify-center p-6"
                    >
                        <div className="text-center pointer-events-auto"> {/* Enable pointer events on CTA */}
                            <h2 className="text-5xl md:text-7xl font-bold text-white/90 mb-8">Hear Everything.</h2>
                            <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors tracking-wide">
                                Pre-order Now
                            </button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
