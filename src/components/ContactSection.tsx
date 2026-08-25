import React from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowUpRight, MessageSquare, Sparkles } from 'lucide-react';
import { SocialIcons } from './ui/social-icons';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';
import { MultiStyleSegment } from '../types';

export const ContactSection: React.FC = () => {
  const headerSegments: MultiStyleSegment[] = [
    { text: "Let's", className: 'text-[#E1E0CC] font-slackey font-normal' },
    { text: 'Create', className: 'font-serif italic text-[#ffe286]' },
    { text: 'Something', className: 'text-[#E1E0CC] font-slackey font-normal' },
    { text: 'Extraordinary', className: 'text-[#DEDBC8] font-normal' },
  ];

  return (
    <footer id="contact" className="bg-black text-[#E1E0CC] pt-16 pb-12 px-4 md:px-8 relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#101010] rounded-[2.5rem] p-8 sm:p-12 md:p-16 border border-white/5 relative overflow-hidden shadow-2xl">
          {/* Ambient Glow */}
          <div className="absolute -top-24 right-0 w-96 h-96 bg-[#ffe286]/5 blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Col */}
            <div className="lg:col-span-7">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-tight tracking-tight mb-6">
                <WordsPullUpMultiStyle segments={headerSegments} />
              </div>

              <p className="text-gray-400 text-sm sm:text-base max-w-lg font-light leading-relaxed mb-8">
                Available for freelance projects, design consultations, creative direction, and full-time opportunities.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://linkedin.com/in/joyapisi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#ffe286] text-black font-medium text-xs sm:text-sm tracking-wider uppercase hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_25px_rgba(255,226,134,0.3)]"
                >
                  <Mail className="w-4 h-4 text-black" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4 text-black" />
                </a>

                <a
                  href="#hero"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm tracking-wider uppercase text-[#E1E0CC] hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-[#DEDBC8]" />
                  <span>Back to Top</span>
                </a>
              </div>
            </div>

            {/* Right Col */}
            <div className="lg:col-span-5 flex flex-col justify-between lg:pl-10 lg:border-l lg:border-white/10 space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2 font-mono">
                  Direct Inquiries & Connect
                </span>
                <a
                  href="https://linkedin.com/in/joyapisi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg sm:text-xl md:text-2xl font-light text-[#E1E0CC] hover:text-[#ffe286] transition-colors break-all inline-flex items-center gap-2"
                >
                  <span>linkedin.com/in/joyapisi</span>
                  <ArrowUpRight className="w-5 h-5 text-[#ffe286] shrink-0" />
                </a>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 block mb-3 font-mono">
                  Social Channels
                </span>
                <SocialIcons />
              </div>

              <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-400 font-mono">
                <span>© {new Date().getFullYear()} Joy Design Studio</span>
                <span className="text-[#ffe286]">All rights reserved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ContactSection;
