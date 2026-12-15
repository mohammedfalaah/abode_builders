"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass, MapPin } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/team";
import { TeamMember } from "@/types";
import { useModal } from "@/context/ModalContext";

export default function Team({
  members = TEAM_MEMBERS,
}: {
  members?: TeamMember[];
}) {
  const { openQuote } = useModal();

  return (
    <section
      id="team"
      className="py-24 sm:py-32 bg-white text-[#252522] relative border-b border-[#E8DDCC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 mb-3"
            >
              <span className="w-8 h-[1px] bg-[#8A7158]" />
              <span className="text-xs uppercase tracking-[0.28em] text-[#8A7158] font-bold">
                OUR STUDIO TEAM
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#252522] tracking-tight leading-tight"
            >
              Minds Behind <br />
              <span className="italic font-medium text-[#8A7158]">
                Every Space.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-sm sm:text-base text-[#252522]/75 max-w-md font-normal leading-relaxed"
          >
            Our multidisciplinary studio brings together architects, structural engineers, interior designers, and master craftsmen dedicated to building enduring homes.
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {members.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group rounded-3xl bg-[#F8F6F1] border border-[#E8DDCC] hover:border-[#8A7158] overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <div>
                {/* Portrait */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E8DDCC]/40">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

                  {/* Discipline Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] uppercase tracking-wider font-bold text-[#252522] shadow-sm">
                    {member.discipline}
                  </div>

                  {/* Experience Pill */}
                  <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-[#252522]/85 backdrop-blur-md text-[10px] uppercase tracking-wider font-semibold text-[#F8F6F1]">
                    {member.experience}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 space-y-2.5">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#252522] group-hover:text-[#8A7158] transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-[#8A7158] mt-0.5">
                      {member.role}
                    </p>
                  </div>

                  <p className="text-xs text-[#252522]/75 leading-relaxed font-normal">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Footer Row */}
              <div className="px-6 py-4 border-t border-[#E8DDCC] flex items-center justify-between text-[11px] text-[#252522]/65">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8A7158]" />
                  {member.location}
                </span>
                <Compass className="w-3.5 h-3.5 text-[#B5A18A] group-hover:text-[#8A7158] transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Team Consultation Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#F8F6F1] border border-[#E8DDCC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#8A7158] font-bold block mb-1">
              Studio Consultation
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#252522]">
              Ready to meet our architects and plan your home?
            </h3>
          </div>

          <button
            onClick={() => openQuote("Studio Team Consultation")}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#252522] hover:bg-[#8A7158] text-[#F8F6F1] text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <span>Book Studio Meeting</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
