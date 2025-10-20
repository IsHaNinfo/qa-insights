// components/TestMethodCard.tsx
"use client";

import React from 'react';
import { motion } from 'framer-motion';
// Import icons from lucide-react (assuming you installed it previously)
import { ClipboardCheck, Gauge, Repeat2, MousePointer2, ShieldCheck, Aperture, LucideIcon } from 'lucide-react';

// Map icon names to actual Lucide components
const iconMap: { [key: string]: LucideIcon } = {
  ClipboardCheck, Gauge, Repeat2, MousePointer2, ShieldCheck, Aperture
};

interface TestMethodCardProps {
  title: string;
  description: string;
  icon: keyof typeof iconMap;
  color: string;
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 100 }
  },
};

export const TestMethodCard: React.FC<TestMethodCardProps> = ({ title, description, icon, color }) => {
  const IconComponent = iconMap[icon];

  return (
    // Use motion.div to apply Framer Motion variants
    <motion.div
      variants={itemVariants}
      className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
    >
      <div className={`p-3 rounded-lg w-fit mb-4 ${color}`}>
        {IconComponent && <IconComponent className="h-7 w-7" />}
      </div>
      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 flex-grow">{description}</p>
      {/*<a 
        href="#" 
        className="mt-4 text-primary font-semibold hover:underline self-start"
      >
        Explore Deep Dive →
      </a>*/}
    </motion.div>
  );
};