'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// Importing images using the exact file names requested
import TestimonialPersonOne from '@/public/images/TestimonialPersonOne.png';
import TestimonialPersonTwo from '@/public/images/TestimonialPersonTwo.png';
import TestimonialPersonThree from '@/public/images/TestimonialPersonThree.png';

interface TestimonialData {
  quote: string;
  name: string;
  role: string;
  image: any;
}

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  const testimonials: TestimonialData[] = [
    {
      quote: "They did an absolute clean shine! My vehicle completely looks brand new from interior upholstery to exterior paint. The express hot wax makes a true difference. Highly recommended!",
      name: "STEVAN'S ALBERT",
      role: "CEO Co-id",
      image: TestimonialPersonOne,
    },
    {
      quote: "The team provides pristine attention to detail. Every single speck of dust was completely eliminated from the dashboard vents, and the leather finish feels incredibly luxurious.",
      name: "MARCUS VANCE",
      role: "Founder AutoGlow",
      image: TestimonialPersonTwo,
    },
    {
      quote: "Unrivaled customer service and immaculate results! Their premium foam conditioning process brings out a deep reflective gloss that lasts for weeks. Simply phenomenal work.",
      name: "JESSICA KLINE",
      role: "Operations Director",
      image: TestimonialPersonThree,
    },
  ];

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
      setIsTransitioning(false);
    }, 200);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
      setIsTransitioning(false);
    }, 200);
  };

  return (
    <section className="w-full bg-[#f6f6f7] py-16 md:py-24 font-sans overflow-hidden">
      <div className="w-full max-w-5xl mx-auto px-6 md:px-12 flex flex-col items-center">
        
        {/* Main Content Card Container */}
        <div className="w-full bg-white rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.04)] p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between min-h-[400px] md:min-h-[380px] relative transition-all duration-300">
          
          {/* Left Block: Content Details */}
          <div className={`w-full md:w-7/12 flex flex-col justify-center order-2 md:order-1 transition-opacity duration-200 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-zinc-900 mb-6">
              Our <span className="text-[#df4a32]">Testimonial</span>
            </h2>
            
            <blockquote className="text-zinc-500 font-medium text-sm md:text-base leading-relaxed mb-6 italic max-w-[480px]">
              "{testimonials[currentIndex].quote}"
            </blockquote>
            
            <div>
              <h4 className="text-sm md:text-base font-extrabold text-zinc-800 tracking-wide uppercase">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-xs font-semibold text-zinc-400 mt-0.5">
                {testimonials[currentIndex].role}
              </p>
            </div>
          </div>

          {/* Right Block: Cutout Face Image */}
          <div className={`w-full md:w-5/12 flex justify-center md:justify-end order-1 md:order-2 mb-8 md:mb-0 relative transition-all duration-200 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
            <div className="w-[180px] sm:w-[220px] md:w-[260px] aspect-[1/1.1] relative pointer-events-none select-none">
              <Image
                src={testimonials[currentIndex].image}
                alt={`${testimonials[currentIndex].name} Testimonial Portrait`}
                fill
                priority
                sizes="(max-w-768px) 220px, 260px"
                className="object-contain object-bottom"
              />
            </div>
          </div>

        </div>

        {/* Dynamic Carousel Navigation Controls */}
        <div className="flex items-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            aria-label="Previous Testimonial"
            className="w-12 h-12 bg-[#df4a32] text-white rounded-full flex items-center justify-center shadow-[0_6px_15px_rgba(223,74,50,0.3)] hover:bg-[#c63f29] transition-all duration-200 active:scale-95"
          >
            <ArrowLeft size={18} strokeWidth={2.5} />
          </button>
          
          <button
            onClick={handleNext}
            aria-label="Next Testimonial"
            className="w-12 h-12 bg-zinc-800 text-white rounded-full flex items-center justify-center shadow-[0_6px_15px_rgba(39,39,42,0.2)] hover:bg-zinc-900 transition-all duration-200 active:scale-95"
          >
            <ArrowRight size={18} strokeWidth={2.5} />
          </button>
        </div>

      </div>
    </section>
  );
}