"use client";

import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Web Platforms",
    desc: "React and Next.js applications connected to secure APIs and reliable databases.",
  },
  {
    num: "02",
    title: "Mobile Applications",
    desc: "React Native and Expo applications for iOS and Android.",
  },
  {
    num: "03",
    title: "Enterprise Systems",
    desc: "Dashboards, workflows and integrations for complex business operations.",
  },
  {
    num: "04",
    title: "SAP & Warehouse Solutions",
    desc: "Operational systems connected with SAP Business One and warehouse workflows.",
  },
  {
    num: "05",
    title: "WordPress Development",
    desc: "Custom WordPress websites, WooCommerce solutions and tailored plugins.",
  }
];

export function Chapter06Expertise() {
  return (
    <section id="expertise" className="py-24 md:py-32 bg-[#090909]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="mb-20">
          <div className="text-[10px] font-mono text-[#92928D] mb-6">06 / EXPERTISE</div>
          <h2 className="text-[3rem] sm:text-[4.5rem] font-grotesk font-bold text-[#F1EFE8] tracking-tight">
            WHAT I CAN <br /> <span className="font-serif-italic font-normal text-[#FF4D1C]">BUILD FOR YOU.</span>
          </h2>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {services.map((service) => (
            <div 
              key={service.num}
              className="group flex flex-col md:flex-row md:items-center justify-between py-10 md:py-16 border-b border-white/10 hover:bg-[#111111] transition-colors px-4 -mx-4 cursor-none relative"
            >
              <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-16 w-full md:w-1/2">
                <span className="text-sm font-mono text-[#92928D] group-hover:text-[#FF4D1C] transition-colors">{service.num}</span>
                <h3 className="text-3xl md:text-5xl font-grotesk font-bold text-[#F1EFE8] group-hover:translate-x-4 transition-transform duration-500">{service.title}</h3>
              </div>
              <div className="w-full md:w-1/3 mt-6 md:mt-0 pr-4">
                <p className="text-lg text-[#92928D] font-sans leading-relaxed group-hover:text-[#F1EFE8] transition-colors duration-500">
                  {service.desc}
                </p>
              </div>
              {/* Optional: Add hover project preview here inside a fixed/absolute portal following cursor */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
