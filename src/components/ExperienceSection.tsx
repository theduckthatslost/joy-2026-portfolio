import React from 'react';
import { motion } from 'motion/react';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';
import { MultiStyleSegment } from '../types';
import BorderGlow from './BorderGlow';

export const ExperienceSection: React.FC = () => {
  const headerSegments: MultiStyleSegment[] = [
    {
      text: 'Work',
      className: 'text-[#E1E0CC] font-slackey font-normal',
    },
    {
      text: 'Experience',
      className: 'font-slackey font-normal text-[#DEDBC8]',
    },
  ];

  return (
    <section
      id="experience"
      className="bg-black py-20 sm:py-28 md:py-36 px-4 md:px-8 relative z-10 overflow-hidden"
    >
      {/* Subtle Noise overlay */}
      <div className="bg-noise absolute inset-0 opacity-[0.12] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20 max-w-4xl mx-auto">
          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium leading-snug tracking-tight">
            <WordsPullUpMultiStyle
              segments={headerSegments}
              delay={0.1}
              stagger={0.06}
              containerClassName="inline-flex flex-wrap justify-center text-center"
            />
          </div>
        </div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* BENTO CARD 1: BUY MY SPACE (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <BorderGlow
              edgeSensitivity={30}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={28}
              glowRadius={40}
              glowIntensity={1.0}
              coneSpread={25}
              animated={false}
              colors={['#ffe286', '#f9f9f9', '#e2b730']}
              className="h-full shadow-2xl"
            >
              <div className="p-7 sm:p-9 relative h-full flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-72 h-72 bg-[#ffe286]/5 blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />

                <div>
                  {/* Workplace Name */}
                  <div className="mb-2">
                    <h3 className="text-base sm:text-lg md:text-xl font-slackey font-normal uppercase tracking-wider text-[#DEDBC8]">
                      BUY MY SPACE
                    </h3>
                  </div>

                  {/* Role Title */}
                  <h4 className="text-lg sm:text-xl font-normal text-[#E1E0CC] tracking-tight mb-5">
                    Sr. UX Researcher and Frontend Dev
                  </h4>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] shrink-0 mt-2" />
                      <span>
                        Ensuring chats with clients on the website's catalog are automated
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] shrink-0 mt-2" />
                      <span>
                        Collaborating with various stakeholders to collect data for UX research and streamline the company's website to cater for client-needs
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] shrink-0 mt-2" />
                      <span>
                        Proposing and implementing UX improvements to the company's catalog
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </BorderGlow>
          </motion.div>

          {/* BENTO CARD 2: AFRICA DIGITAL MEDIA INSTITUTE (ADMI) (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <BorderGlow
              edgeSensitivity={30}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={28}
              glowRadius={40}
              glowIntensity={1.0}
              coneSpread={25}
              animated={false}
              colors={['#ffe286', '#f9f9f9', '#e2b730']}
              className="h-full shadow-2xl"
            >
              <div className="p-7 sm:p-9 relative h-full flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-72 h-72 bg-[#e2b730]/5 blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />

                <div>
                  {/* Workplace Name */}
                  <div className="mb-2">
                    <h3 className="text-base sm:text-lg md:text-xl font-slackey font-normal uppercase tracking-wider text-[#DEDBC8]">
                      AFRICA DIGITAL MEDIA INSTITUTE (ADMI)
                    </h3>
                  </div>

                  {/* Role Title */}
                  <h4 className="text-lg sm:text-xl font-normal text-[#E1E0CC] tracking-tight mb-5">
                    Creative UI/UX Trainer
                  </h4>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] shrink-0 mt-2" />
                      <span>
                        Integrating real-world projects into students' projects to prepare them for job-seeking
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] shrink-0 mt-2" />
                      <span>
                        Contributing to and proposing improvements to ADMI's online platforms to improve the quality of user experience and overall performance by 8%.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </BorderGlow>
          </motion.div>

          {/* BENTO CARD 3: SAFARICOM PLC (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-6"
          >
            <BorderGlow
              edgeSensitivity={30}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={28}
              glowRadius={40}
              glowIntensity={1.0}
              coneSpread={25}
              animated={false}
              colors={['#ffe286', '#f9f9f9', '#e2b730']}
              className="h-full shadow-2xl"
            >
              <div className="p-7 sm:p-9 relative h-full flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-72 h-72 bg-[#ffe286]/5 blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />

                <div>
                  {/* Workplace Name */}
                  <div className="mb-2">
                    <h3 className="text-base sm:text-lg md:text-xl font-slackey font-normal uppercase tracking-wider text-[#DEDBC8]">
                      SAFARICOM PLC
                    </h3>
                  </div>

                  {/* Role Title */}
                  <h4 className="text-lg sm:text-xl font-normal text-[#E1E0CC] tracking-tight mb-5">
                    Graduate Frontend Intern
                  </h4>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] shrink-0 mt-2" />
                      <span>
                        Designed the UI & Front-end of a mini-app on the M-Pesa Business Super App to simplify the merchant self-onboarding experience by 17%
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] shrink-0 mt-2" />
                      <span>
                        Designed a gaming app with my team during a Hackathon held by Vodacom through Safaricom PLC. This was intended to enhance the Business revenue by 8%
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] shrink-0 mt-2" />
                      <span>
                        Developed responsive user interfaces using HTML, CSS, and Frontend design principles
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </BorderGlow>
          </motion.div>

          {/* BENTO CARD 4: PALID INVESTMENT LTD. (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-6"
          >
            <BorderGlow
              edgeSensitivity={30}
              glowColor="40 80 80"
              backgroundColor="#120F17"
              borderRadius={28}
              glowRadius={40}
              glowIntensity={1.0}
              coneSpread={25}
              animated={false}
              colors={['#ffe286', '#f9f9f9', '#e2b730']}
              className="h-full shadow-2xl"
            >
              <div className="p-7 sm:p-9 relative h-full flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-72 h-72 bg-[#e2b730]/5 blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />

                <div>
                  {/* Workplace Name & Period */}
                  <div className="flex items-baseline justify-between gap-3 mb-2 flex-wrap">
                    <h3 className="text-base sm:text-lg md:text-xl font-slackey font-normal uppercase tracking-wider text-[#DEDBC8]">
                      PALID INVESTMENT LTD.
                    </h3>
                    <span className="text-xs font-mono text-gray-400">2020-2023</span>
                  </div>

                  {/* Role Title */}
                  <h4 className="text-lg sm:text-xl font-normal text-[#E1E0CC] tracking-tight mb-5">
                    Junior Front-end Developer
                  </h4>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] shrink-0 mt-2" />
                      <span>
                        Designed interactive digital content and email templates to support customer engagement and brand communication
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DEDBC8] shrink-0 mt-2" />
                      <span>
                        Collaborated with stakeholders to improve user experience and digital presentation strategies
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </BorderGlow>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
