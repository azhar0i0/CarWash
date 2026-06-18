import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ExperienceSection() {
    return (
        <section className="w-full px-6 md:px-12 lg:px-24 py-16 md:py-24 bg-white font-sans">

            <div className='max-w-7xl mx-auto'>

                {/* Section Header */}
                <div className="flex flex-col items-center text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-[2.5rem] font-extrabold text-zinc-800 tracking-tight uppercase mb-4">
                        Best <span className="text-[#df4a32]">Car Wash</span> Experience
                    </h2>
                    <p className="text-sm text-zinc-500 font-medium max-w-[600px] leading-relaxed">
                        We provide a dazzling shine with our Best Wash, priced at just $30. This package includes a Triple Foam Conditioner, Express Hot Wax & Dry.
                    </p>
                </div>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[500px]">

                    {/* Left Column: Large Image Card */}
                    <div className="relative w-full rounded-[2rem] overflow-hidden group min-h-[400px] lg:min-h-full">
                        {/* Background Image */}
                        <img
                            src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                            alt="Person wiping down car interior dashboard"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {/* Gradient Overlay for Text Readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 flex flex-col gap-4">
                            <h3 className="text-white text-3xl md:text-4xl font-light tracking-tight uppercase">
                                Our Best <span className="font-extrabold">Services</span>
                            </h3>
                            <p className="text-zinc-300 text-xs md:text-sm leading-relaxed max-w-[350px] font-medium tracking-wide">
                                WE PROVIDE A DAZZLING SHINE WITH OUR BEST WASH, PRICED AT JUST $30. THIS PACKAGE INCLUDES A TRIPLE FOAM CONDITIONER, EXPRESS HOT WAX & DRY.
                            </p>
                            <div className="mt-2">
                                <button className="px-8 py-3 bg-[#df4a32] text-white text-sm font-semibold rounded-full hover:bg-[#c63f29] transition-all duration-300 shadow-[0_10px_20px_rgba(223,74,50,0.3)] hover:-translate-y-0.5">
                                    Appointment
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Stacked Cards */}
                    <div className="flex flex-col gap-6">

                        {/* Top Right Card: Image Card */}
                        <div className="relative w-full rounded-[2rem] overflow-hidden group flex-1 min-h-[250px] lg:min-h-[300px]">
                            <img
                                src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80"
                                alt="Professional washing white car"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Action Button */}
                            <button className="absolute bottom-6 right-6 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgb(0,0,0,0.15)] text-[#df4a32] hover:bg-[#df4a32] hover:text-white transition-all duration-300 hover:scale-105">
                                <ArrowUpRight strokeWidth={2.5} size={24} />
                            </button>
                        </div>

                        {/* Bottom Right Card: Stats Card */}
                        <div className="w-full rounded-[2rem] bg-[#e3684b] p-8 flex flex-col justify-center gap-6 min-h-[160px]">

                            {/* Avatar Stack */}
                            <div className="flex items-center">
                                <div className="flex -space-x-3 bg-white/20 p-1.5 rounded-full backdrop-blur-sm border border-white/20">
                                    <img className="w-10 h-10 rounded-full border-2 border-[#e3684b] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer 1" />
                                    <img className="w-10 h-10 rounded-full border-2 border-[#e3684b] object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer 2" />
                                    <img className="w-10 h-10 rounded-full border-2 border-[#e3684b] object-cover" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Customer 3" />
                                </div>
                            </div>

                            {/* Stats Row */}
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div className="flex flex-col">
                                    <span className="text-white text-3xl font-extrabold tracking-tight">$10B+</span>
                                    <span className="text-white/80 text-xs font-medium uppercase tracking-wider mt-1">Total Revenue</span>
                                </div>

                                <div className="hidden sm:block w-[1px] h-10 bg-white/20"></div>

                                <div className="flex flex-col">
                                    <span className="text-white text-3xl font-extrabold tracking-tight">2M+</span>
                                    <span className="text-white/80 text-xs font-medium uppercase tracking-wider mt-1">Customers Served</span>
                                </div>

                                <div className="hidden sm:block w-[1px] h-10 bg-white/20"></div>

                                <div className="flex flex-col">
                                    <span className="text-white text-3xl font-extrabold tracking-tight">05B+</span>
                                    <span className="text-white/80 text-xs font-medium uppercase tracking-wider mt-1">Active Users</span>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}