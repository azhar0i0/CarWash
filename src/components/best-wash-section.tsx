'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import BestWashCar from '@/public/images/BestWashCar.png';

export default function BestWashSection() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2, delayChildren: 0.3 } 
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.8,
        },
    },
};

  return (
    <section className="relative w-full bg-[#f6f6f7] overflow-hidden min-h-[500px] md:min-h-[600px] flex items-center font-sans z-0">
      
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[60%] h-full bg-white/40 skew-x-12 transform origin-top-right"></div>
        <div className="absolute bottom-0 left-0 w-[40%] h-[60%] bg-white/20 -skew-y-6 transform origin-bottom-left"></div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full relative z-10 flex flex-col md:flex-row h-full px-10"
      >
        
        {/* Left Content Column */}
        <div className="w-full md:w-5/12 flex flex-col justify-center pt-16 md:pt-0 pb-12 md:pb-0 relative z-20 px-4 md:px-0">
          <motion.div variants={itemVariants} className="flex flex-col select-none">
            <h2 className="text-[#df4a32] font-black italic text-[5.5rem] sm:text-[7rem] md:text-[8rem] lg:text-[9.5rem] leading-[0.8] tracking-[-0.04em] uppercase">
              Best
            </h2>
            <h2 className="text-zinc-900 font-black italic text-[5.5rem] sm:text-[7rem] md:text-[8rem] lg:text-[9.5rem] leading-[0.85] tracking-[-0.04em] uppercase">
              Wash
            </h2>
          </motion.div>
          
          <motion.p variants={itemVariants} className="mt-6 md:mt-8 text-sm text-zinc-500 leading-relaxed max-w-[280px] font-medium tracking-wide">
            Experience the sleek and sophisticated essence of contemporary design with our meticulously
          </motion.p>
          
          <motion.div variants={itemVariants} className="mt-8 md:mt-10">
            <button className="px-8 py-3 bg-[#df4a32] text-white text-sm font-semibold rounded-full hover:bg-[#c63f29] transition-colors duration-300 shadow-[0_10px_20px_rgba(223,74,50,0.2)]">
              Appointment
            </button>
          </motion.div>
        </div>

        {/* Right Content Column */}
        <div className="w-full md:w-7/12 relative flex flex-col pt-8 md:pt-20 min-h-[350px] md:min-h-[600px]">
          
          {/* <motion.div variants={itemVariants} className="w-full flex justify-end md:pr-8 relative z-20">
            <p className="text-sm text-zinc-500 leading-relaxed max-w-[420px] font-medium tracking-wide text-left">
              Experience the sleek and sophisticated essence of contemporary design with our meticulously crafted vehicle, blending cutting-edge aesthetics with incredible functionality.
            </p>
          </motion.div> */}

          {/* Car Image with Slide-in Motion */}
          <motion.div 
            initial={{ x: 200, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.5 }}
            className="absolute bottom-32 md:-bottom-12 -right-8 w-[120%] md:w-[130%] max-w-[600px] md:max-w-[800px] lg:max-w-[950px] z-10 pointer-events-none"
          >
            <Image
              src={BestWashCar}
              alt="Luxury Silver Car Side View"
              width={800}
              height={400}
              quality={100}
              priority
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}