"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import HeroSectionCar from "@/public/images/HeroSectionCar.png";
import { Settings } from "lucide-react";

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const luxuryTextRef = useRef<HTMLHeadingElement>(null);
    const carTextRef = useRef<HTMLHeadingElement>(null);
    const carImageRef = useRef<HTMLDivElement>(null);
    const leftFloatRef = useRef<HTMLDivElement>(null);
    const rightFloatRef = useRef<HTMLDivElement>(null);
    const pricingRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

            // Initial States
            gsap.set([luxuryTextRef.current, carTextRef.current], { y: 50, opacity: 0, scale: 0.95 });
            gsap.set(carImageRef.current, { scale: 1.1, opacity: 0, y: 30 });
            gsap.set([leftFloatRef.current, rightFloatRef.current], { opacity: 0, x: (i) => i === 0 ? -30 : 30 });
            gsap.set(pricingRef.current, { opacity: 0, y: 40 });

            // Animation Sequence
            tl.to(luxuryTextRef.current, { y: 0, opacity: 1, scale: 1, duration: 1.2 }, 0.2)
                .to(carTextRef.current, { y: 0, opacity: 1, scale: 1, duration: 1.2 }, 0.3)
                .to(carImageRef.current, { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "expo.out" }, 0.6)
                .to([leftFloatRef.current, rightFloatRef.current], { opacity: 1, x: 0, duration: 1, stagger: 0.2 }, 1)
                .to(pricingRef.current, { opacity: 1, y: 0, duration: 1 }, 1.2);

            // Subtle continuous floating for the car
            gsap.to(carImageRef.current, {
                y: "-=10",
                duration: 2.5,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
                delay: 2
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative w-full flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-100px)]">

            {/* Background Huge Text - Top (LUXURY) */}
            <div className="absolute top-[5%] md:top-[0%] w-full flex justify-center z-0 overflow-hidden pointer-events-none px-4">
                <h1
                    ref={luxuryTextRef}
                    className="text-[#df4a32] italic font-black text-[6rem] sm:text-[10rem] md:text-[14rem] lg:text-[18rem] xl:text-[22rem] leading-[0.8] tracking-tighter select-none"
                    style={{ WebkitTextStroke: "2px #df4a32" }}
                >
                    LUXURY
                </h1>
            </div>

            {/* Background Huge Text - Bottom (CAR WASH) */}
            <div className="absolute bottom-[40%] md:bottom-[10%] w-full flex justify-center z-0 overflow-hidden pointer-events-none px-4">
                <h1
                    ref={carTextRef}
                    className="text-[#BFBFC1] italic drop-shadow-[0_10px_10px_rgba(0,0,0,0.05)] font-black text-[5rem] sm:text-[8rem] md:text-[12rem] lg:text-[12rem] xl:text-[16rem] leading-[0.8] tracking-tighter select-none"
                >
                    CAR WASH
                </h1>
            </div>

            {/* Centered Vehicle Image */}
            <div
                ref={carImageRef}
                className="absolute top-1/3 md:top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 w-[90%] max-w-[500px] md:max-w-[700px] lg:max-w-[900px] xl:max-w-[1100px] 2xl:max-w-[1300px]"
            >
                <Image
                    src={HeroSectionCar}
                    alt="Luxury Car Wash Concept"
                    priority
                    className="w-[800px] h-auto object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.3)] mx-auto"
                />
            </div>

            {/* Floating Info Block - Left */}
            <div
                ref={leftFloatRef}
                className="absolute left-6 md:left-12 lg:left-24 top-1/2 -translate-y-1/2 z-20 hidden md:block"
            >
                <div className="flex items-center gap-3">
                    <div className="w-8 h-[2px] bg-zinc-400"></div>
                    <span className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Protect</span>
                </div>
                <p className="mt-2 text-xs font-medium text-zinc-800 tracking-wider max-w-[120px] leading-relaxed">
                    YOUR VEHICLE FROM RAIN / DUST
                </p>
            </div>

            {/* Floating Info Block - Right */}
            <div
                ref={rightFloatRef}
                className="absolute right-6 md:right-12 lg:right-24 top-1/2 -translate-y-1/2 z-20 hidden md:flex items-center gap-4"
            >
                <div className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center bg-white/50 backdrop-blur-sm">
                    <Settings className="w-4 h-4 text-zinc-600 animate-[spin_6s_linear_infinite]" />
                </div>
                <p className="text-xs font-bold tracking-widest text-zinc-800 uppercase max-w-[100px] leading-relaxed">
                    Automated<br />Car Wash
                </p>
            </div>

            {/* Bottom Pricing Area */}
            <div
                ref={pricingRef}
                className="absolute bottom-[-0px] md:bottom-[-40px] left-0 w-full px-6 md:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-center gap-6 z-20 py-6"
            >
                {/* Left Pricing */}
                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="flex flex-col text-right">
                        <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Basic</span>
                        <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Wash</span>
                    </div>
                    <div className="text-4xl md:text-5xl font-black text-[#df4a32] group-hover:scale-110 transition-transform origin-left">
                        $6
                    </div>
                    <div className="flex flex-col gap-1 border-l border-zinc-300 pl-4">
                        <span className="text-[10px] font-bold text-zinc-400 tracking-wider">PRE-WASH / CLEAR COAT RUST /</span>
                        <span className="text-[10px] font-bold text-zinc-400 tracking-wider">SPOT FREE RINSE / TIRE CLEANING</span>
                    </div>
                </div>

                {/* Right Pricing */}
                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="flex flex-col text-right">
                        <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Ultra</span>
                        <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Wash</span>
                    </div>
                    <div className="text-4xl md:text-5xl font-black text-[#df4a32] group-hover:scale-110 transition-transform origin-left">
                        $20
                    </div>
                    <div className="flex flex-col gap-1 border-l border-zinc-300 pl-4">
                        <span className="text-[10px] font-bold text-zinc-400 tracking-wider">CERAMIC SHIELD / FOAM BATH /</span>
                        <span className="text-[10px] font-bold text-zinc-400 tracking-wider">DEEP TIRE SCRUB / BUG BUSTER</span>
                    </div>
                </div>
            </div>

        </section>
    );
}