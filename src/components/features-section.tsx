import React from 'react';
import { Check } from 'lucide-react';

export default function FeaturesSection() {
    return (
        <section className="w-full px-6 md:px-12 lg:px-24 py-16 md:py-24 bg-white font-sans">

            <div className='max-w-7xl mx-auto'>

                {/* Row 1: Text Left, Image Right */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                    {/* Text Content */}
                    <div className="order-2 md:order-1 flex flex-col justify-center">
                        <div className="w-12 h-[3px] bg-[#df4a32] mb-6"></div>
                        <h2 className="text-3xl md:text-[2.5rem] font-extrabold uppercase leading-tight tracking-tight text-zinc-800 mb-6">
                            <span className="text-[#df4a32]">Revitalize</span> Your<br />Ride
                        </h2>
                        <p className="text-sm text-zinc-500 font-medium leading-[1.8] max-w-[400px]">
                            Experience the Ultimate Transformation - From Grime to Dazzling. Our Expert Care Ensures Every Detail Shines, Boosting Your Vehicle's Beauty, Confidence, And Longevity On Every Journey. Making Every Mile a Testament to Excellence.
                        </p>
                    </div>

                    {/* Image Content */}
                    <div className="order-1 md:order-2 w-full rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.08)] group aspect-[4/3] md:aspect-[16/11]">
                        <img
                            src="https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=1400&q=80"
                            alt="Person scrubbing a yellow car's wheel with soapy sponge"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                </div>

                {/* Spacer between rows */}
                <div className="h-20 md:h-32 w-full"></div>

                {/* Row 2: Image Left, Text Right */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                    {/* Image Content */}
                    <div className="order-1 w-full rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.08)] group aspect-[4/3] md:aspect-[16/11]">
                        <img
                            src="https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=1400&q=80"
                            alt="Man pressure washing a soapy black car"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>

                    {/* Text Content */}
                    <div className="order-2 flex flex-col justify-center md:pl-8">
                        <div className="w-12 h-[3px] bg-[#df4a32] mb-6"></div>
                        <h2 className="text-3xl md:text-[2.5rem] font-extrabold uppercase leading-tight tracking-tight text-zinc-800 mb-6">
                            <span className="text-[#df4a32]">Pure</span> Clean
                        </h2>
                        <p className="text-sm text-zinc-500 font-medium leading-[1.8] max-w-[400px] mb-8">
                            Where Precision Meets Purity - Impeccable Care For Your Vehicle Inside and Out, Ensuring Every Detail Sparkles with Unmatched Brilliance.
                        </p>

                        {/* Checklist */}
                        <ul className="flex flex-col gap-4">
                            <li className="flex items-center gap-3">
                                <Check className="text-[#df4a32] w-4 h-4 flex-shrink-0" strokeWidth={3} />
                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                                    World Approved Washing Process
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Check className="text-[#df4a32] w-4 h-4 flex-shrink-0" strokeWidth={3} />
                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                                    Award Winning Car Wash Company
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Check className="text-[#df4a32] w-4 h-4 flex-shrink-0" strokeWidth={3} />
                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                                    Optimum Dose of Shampoo
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

        </section>
    );
}