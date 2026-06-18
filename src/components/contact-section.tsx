'use client';

import React from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="w-full py-32 bg-white font-sans text-zinc-900">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-[#df4a32] font-bold tracking-[0.2em] uppercase text-xs mb-3 block">Contact Support</span>
            <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tight">
              Get in touch.
            </h2>
          </div>
          <p className="max-w-xs text-zinc-500 text-sm leading-relaxed font-medium">
            Ready to elevate your vehicle's aesthetic? Connect with our detailing experts for a consultation today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-12">
            {[
              { icon: Mail, label: 'Email', value: 'hello@breezywash.com' },
              { icon: Phone, label: 'Call', value: '+1 (234) 567-890' },
              { icon: MapPin, label: 'Visit', value: '123 Sparkle Ave, NY 10001' }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-6 border-b border-zinc-100 pb-8">
                <div className="text-[#df4a32] pt-1">
                  <item.icon size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">{item.label}</h4>
                  <p className="text-lg font-medium">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Refined Form */}
          <div className="lg:col-span-7">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Full Name</label>
                <input type="text" className="w-full border-b border-zinc-200 py-3 outline-none focus:border-[#df4a32] transition-colors bg-transparent text-sm" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Email Address</label>
                <input type="email" className="w-full border-b border-zinc-200 py-3 outline-none focus:border-[#df4a32] transition-colors bg-transparent text-sm" placeholder="john@example.com" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Message</label>
                <textarea rows={4} className="w-full border-b border-zinc-200 py-3 outline-none focus:border-[#df4a32] transition-colors bg-transparent text-sm resize-none" placeholder="Tell us about your vehicle..." />
              </div>
              <button className="md:col-span-2 mt-4 bg-zinc-900 text-white px-10 py-4 text-xs font-bold uppercase tracking-widest flex items-center gap-3 hover:bg-[#df4a32] transition-colors duration-300 w-fit">
                Send Request
                <ArrowRight size={14} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}