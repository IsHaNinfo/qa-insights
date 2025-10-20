// app/testing-methods/page.tsx (assuming file name is correct)
"use client";

import { motion } from 'framer-motion';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TestMethodCard } from "@/components/TestMethodCard";

// (Place the testingMethods data here or import it from a separate file)
const testingMethods = [
  {
    id: 1,
    title: "Functional Testing 🛠️",
    description: "Ensures the software functions exactly as specified in the requirements. Includes Unit, Integration, System, and Acceptance testing.",
    icon: "ClipboardCheck" as const, // Add 'as const' to satisfy the type
    color: "bg-primary/20 text-primary",
  },
  {
    id: 2,
    title: "Non-Functional Testing 🚀",
    description: "Checks aspects that are not related to specific functions, such as performance, reliability, scalability, and security.",
    icon: "Gauge" as const,
    color: "bg-purple-600/20 text-purple-600",
  },
  {
    id: 3,
    title: "Regression Testing 🔄",
    description: "Verifies that recent code changes haven't adversely affected existing, previously working features.",
    icon: "Repeat2" as const,
    color: "bg-red-600/20 text-red-600",
  },
  {
    id: 4,
    title: "Usability Testing 🧑‍💻",
    description: "Measures how easy and intuitive the software is for end-users to operate and navigate.",
    icon: "MousePointer2" as const,
    color: "bg-green-600/20 text-green-600",
  },
  {
    id: 5,
    title: "Security Testing 🔒",
    description: "Identifies vulnerabilities in the application to protect data and maintain system functionality.",
    icon: "ShieldCheck" as const,
    color: "bg-yellow-600/20 text-yellow-600",
  },
  {
    id: 6,
    title: "Accessibility Testing ♿",
    description: "Ensures the application is usable by people with disabilities (visual, auditory, physical, cognitive, etc.).",
    icon: "Aperture" as const,
    color: "bg-teal-600/20 text-teal-600",
  },
];

// Container variant for staggered animation
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Each child appears 0.1s after the previous one
    },
  },
};

export default function TestMethodPage() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
          <div className="layout-container flex h-full grow flex-col">
            <div className="flex flex-1 justify-center">
              <div className="layout-content-container flex flex-col w-full max-w-8xl">
                <Header />
                <main className="flex-1 px-4 md:px-10 py-8">
                  <div className="@container">
                
                {/* Hero Header */}
                <div className="text-center py-12 md:py-16">
                  <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
                    Essential QA Testing Methods
                  </h1>
                  <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                    A comprehensive guide to the core methodologies that ensure software quality, performance, and reliability.
                  </p>
                </div>
                
                {/* Framer Motion Grid Container */}
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  // Use whileInView to trigger animation as the user scrolls to the section
                  // whileInView="visible"
                  // viewport={{ once: true, amount: 0.2 }}
                >
                  {/* Map over the methods to create animated cards */}
                  {testingMethods.map((method) => (
                    <TestMethodCard key={method.id} {...method} />
                  ))}
                </motion.div>
                
                {/* Additional Content Section */}
                <section className="py-12 px-4">
                  <h2 className="text-3xl font-bold mb-4">Understanding the V-Model and Agile Testing</h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Beyond individual methods, understanding frameworks like the V-Model (sequential testing phases) and the Agile approach (continuous testing) is key to modern QA. These structures determine *when* and *how* the above methods are applied in the development lifecycle.
                  </p>
                </section>

              </div>
                </main>
                <Footer />
              </div>
            </div>
          </div>
        </div>
  );
}