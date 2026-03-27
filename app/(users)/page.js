"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// animation
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const page = () => {
  return (
    <div className="bg-gray-50 text-gray-800 "> {/* ✅ navbar space */}

      {/* 🔹 HERO */}
      <div className="relative w-full h-screen"> {/* ✅ full screen */}
        <Image src="/front4.png" alt="Hero" fill className="object-cover hidden md:block" priority />
        <Image src="/front6.png" alt="Hero Mobile" fill className="object-cover md:hidden" priority />

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

        {/* 🔹 Hero Content */}
        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="text-white max-w-lg">
            
            <p className="text-yellow-400 font-semibold mb-2">
              Electric Drive Technology
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 leading-tight">
              Future of EV Systems
            </h1>

            <p className="text-sm md:text-lg mb-6 text-gray-200">
              High-performance motor drives and scalable EV solutions.
            </p>

            <div className="flex gap-3">
              <Link href="/contact" className="bg-yellow-500 text-black px-5 py-2 rounded-md hover:bg-yellow-400 transition">
                Get Started
              </Link>
              <Link href="/services" className="border border-white px-5 py-2 rounded-md hover:bg-white hover:text-black transition">
                Services
              </Link>
            </div>
          </motion.div>
        </div>

        {/* 🔻 Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-white">

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, repeat: Infinity }}
            className="text-xs tracking-widest mb-1"
          >
            SCROLL
          </motion.span>

          <div className="w-[2px] h-10 bg-white/50 overflow-hidden relative">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="w-full h-4 bg-yellow-400 absolute top-0"
            />
          </div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="text-lg text-yellow-400 mt-1"
          >
            ↓
          </motion.div>
        </div>
      </div>

      {/* 🔹 WHY CHOOSE US */}
      <div className="py-12 px-6 md:px-16 text-center bg-white">
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="show"
          className="text-2xl md:text-4xl font-bold mb-3">
          Why Choose Us
        </motion.h2>

        <p className="text-gray-500 mb-8 max-w-xl mx-auto text-sm">
          Reliable and innovative EV solutions backed by engineering excellence.
        </p>

        <motion.div variants={container} initial="hidden" whileInView="show"
          className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">

          {["Efficiency","Innovation","Reliability","Scalability"].map((title, i) => (
            <motion.div key={i} variants={fadeUp}
              className="bg-gradient-to-br from-white to-yellow-50 p-4 rounded-xl border hover:shadow-md transition">
              
              <Image src="/front2.png" alt="" width={50} height={50} className="mx-auto mb-3"/>
              <h3 className="text-yellow-600 font-semibold text-sm">{title}</h3>
              <p className="text-xs text-gray-600">EV solutions</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 🔹 STATS */}
      <motion.div variants={container} initial="hidden" whileInView="show"
        className="py-10 px-6 md:px-16 bg-yellow-500 text-black text-center">
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["50+ Projects","20+ Clients","5+ Years","100% Quality"].map((item,i)=>(
            <motion.div key={i} variants={fadeUp}>
              <h3 className="text-xl md:text-2xl font-bold">{item.split(" ")[0]}</h3>
              <p className="text-xs">{item.split(" ").slice(1).join(" ")}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 🔹 PRODUCTS */}
      <div className="py-14 px-6 md:px-16">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-10">Our Products</h2>

        <motion.div variants={container} initial="hidden" whileInView="show"
          className="grid gap-6 md:grid-cols-3">

          {[1,2,3].map((item)=>(
            <motion.div key={item} variants={fadeUp}
              className="bg-white rounded-xl shadow hover:shadow-xl overflow-hidden transition">
              
              {/* ✅ Bigger & proper image */}
              <div className="relative h-52 md:h-56">
                <Image 
                  src="/front2.png" 
                  alt="" 
                  fill 
                  className="object-cover hover:scale-105 transition duration-300"
                />
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-base mb-2">EV Controller</h3>
                <p className="text-sm text-gray-600 mb-3">
                  High efficiency motor controller.
                </p>
                <Link href="/" className="text-yellow-600 text-sm font-medium hover:underline">
                  Learn more →
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </div>
  );
};

export default page;