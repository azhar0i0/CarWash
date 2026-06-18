'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ServicesSection() {
    // Animation variants for the grid and individual cards
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3 }
        }
    };

    const cardVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: { 
            y: 0, 
            opacity: 1, 
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
        }
    };

    return (
        <section className="w-full mt-[80px] mx-auto px-4 py-16 md:py-24 bg-white font-sans overflow-hidden">
            <motion.div 
                className='mx-auto max-w-7xl'
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                {/* Section Header */}
                <motion.h2 
                    variants={cardVariants}
                    className="text-3xl md:text-4xl font-extrabold text-zinc-800 tracking-tight uppercase mb-12"
                >
                    Our Best <span className="text-[#DF4A32]">Car Wash</span> Service
                </motion.h2>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">

                    {/* Card 1: Basic Wash */}
                    <motion.div variants={cardVariants} className="flex flex-col group">
                        <div className="relative rounded-2xl overflow-hidden aspect-[16/9] mb-8 bg-zinc-100">
                            <img
                                src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1200&q=80"
                                alt="Man washing car with yellow sponge"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <button className="absolute bottom-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] text-[#DF4A32] hover:bg-[#DF4A32] hover:text-white transition-colors duration-300">
                                <ArrowUpRight strokeWidth={2.5} size={20} />
                            </button>
                        </div>

                        <h3 className="text-xl font-bold text-[#DF4A32] uppercase mb-4 tracking-wide">Basic Wash</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed mb-8 pr-4">
                            Give your car a dazzling shine with our Basic Wash, priced at just $15. This package includes a Triple Foam Conditioner, Express Hot Wax & Dry.
                        </p>

                        <div className="flex items-center gap-8 md:gap-12 mt-auto pt-2">
                            <div className="flex items-center gap-3">
                                <span className="text-4xl font-extrabold text-[#DF4A32] tracking-tighter">268%</span>
                                <span className="text-[10px] font-bold text-zinc-400 uppercase leading-tight max-w-[80px]">More<br />Brightness</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-4xl font-extrabold text-[#DF4A32] tracking-tighter">2.5X</span>
                                <span className="text-[10px] font-bold text-zinc-400 uppercase leading-tight max-w-[100px]">Larger Water<br />Jet Stream</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2: Elite Wash */}
                    <motion.div variants={cardVariants} className="flex flex-col group">
                        <div className="relative rounded-2xl overflow-hidden aspect-[16/9] mb-8 bg-zinc-100">
                            <img
                                src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1200&q=80"
                                alt="Power washing car wheels"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <button className="absolute bottom-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] text-[#DF4A32] hover:bg-[#DF4A32] hover:text-white transition-colors duration-300">
                                <ArrowUpRight strokeWidth={2.5} size={20} />
                            </button>
                        </div>

                        <h3 className="text-xl font-bold text-[#DF4A32] uppercase mb-4 tracking-wide">Elite Wash</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed mb-8 pr-4">
                            Give your car a dazzling shine with our Elite Wash, priced at just $30. This package includes a Triple Foam Conditioner, Express Hot Wax & Dry.
                        </p>

                        <div className="flex items-center gap-8 md:gap-12 mt-auto pt-2">
                            <div className="flex items-center gap-3">
                                <span className="text-4xl font-extrabold text-[#DF4A32] tracking-tighter">16+</span>
                                <span className="text-[10px] font-bold text-zinc-400 uppercase leading-tight max-w-[90px]">Years Of<br />Experiences</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-4xl font-extrabold text-[#DF4A32] tracking-tighter">7+</span>
                                <span className="text-[10px] font-bold text-zinc-400 uppercase leading-tight max-w-[100px]">Hours Guaranteed<br />Results</span>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </motion.div>
        </section>
    );
}