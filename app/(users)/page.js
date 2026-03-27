"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const page = () => {
  return (
    <div className="bg-gray-50 text-gray-800">

      {/* 🔹 HERO SECTION */}
      <div className="relative w-full h-[75vh] md:h-screen">

        <Image
          src="/front4.png"
          alt="Hero"
          fill
          className="object-cover object-left hidden md:block"
          priority
        />

        <Image
          src="/front6.png"
          alt="Hero Mobile"
          fill
          className="object-cover object-center block md:hidden"
          priority
        />

        {/* Gradient overlay (light, premium look) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>

        <div className="absolute inset-0 flex items-center px-6 md:px-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-white max-w-xl"
          >
            <p className="text-blue-400 font-semibold mb-2">
              Electric Drive Technology
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-4">
              Building the Future of EV Systems
            </h1>

            <p className="text-sm sm:text-lg md:text-xl mb-6 text-gray-200">
              We design high-performance motor drives, controllers, and scalable electric mobility solutions.
            </p>

            <div className="flex gap-4">
              <Link href="/contact" className="bg-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
                Get Started
              </Link>
              <Link href="/services" className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
                Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 🔹 CORE FOUNDATION */}
      <div className="py-20 px-6 md:px-20 text-center">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-4"
        >
          Why Choose Us
        </motion.h2>
        <p className="text-gray-500 mb-12 max-w-2xl mx-auto">
          We combine innovation, engineering excellence, and real-world experience to build reliable EV systems.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {[1,2,3,4].map((item) => (
            <motion.div
              key={item}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-2xl transition"
            >
              <Image src="/front2.png" alt="icon" width={60} height={60} className="mx-auto mb-4"/>
              <h3 className="font-semibold text-lg mb-2">Innovation {item}</h3>
              <p className="text-sm text-gray-600">
                Cutting-edge solutions for next-generation electric mobility.
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🔹 PRODUCTS */}
      <div className="py-20 px-6 md:px-20 bg-gradient-to-b from-gray-100 to-white">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          Our Products
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {[1,2,3].map((item) => (
            <motion.div
              key={item}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow hover:shadow-2xl transition overflow-hidden"
            >
              <div className="relative w-full h-52">
                <Image src="/front2.png" alt="product" fill className="object-cover"/>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg mb-2">EV Product {item}</h3>
                <p className="text-sm text-gray-600 mb-3">
                  High efficiency motor controller for electric vehicles.
                </p>
                <Link href="/" className="text-blue-600 font-medium hover:underline">
                  Learn more →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🔹 SERVICES */}
      <div className="py-20 px-6 md:px-20">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          Our Services
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {[1,2,3].map((item) => (
            <motion.div
              key={item}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-2xl transition"
            >
              <Image src="/front2.png" alt="service" width={70} height={70} className="mb-4"/>
              <h3 className="font-semibold text-lg mb-2">Service {item}</h3>
              <p className="text-sm text-gray-600">
                Design, testing, and development of EV systems and components.
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🔹 TEAM */}
      <div className="py-20 px-6 md:px-20 bg-gray-100">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          Our Team
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {[1,2,3,4].map((item) => (
            <motion.div
              key={item}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl text-center shadow hover:shadow-2xl transition"
            >
              <Image 
                src="/front2.png" 
                alt="team" 
                width={100} 
                height={100} 
                className="rounded-full mx-auto mb-4"
              />
              <h3 className="font-semibold text-lg">Team Member {item}</h3>
              <p className="text-sm text-gray-500">EV Engineer</p>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default page;