'use client';

import { FiCalendar, FiChevronDown } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Filters = () => {
  const filters = [
    { name: 'Assessment date', options: ['2025-04-29'] },
    { name: 'Account / Subscription / Project / Cluster', options: ['All'] },
    { name: 'Region / Location / Namespace', options: ['All'] },
    { name: 'Severity', options: ['All'] },
    { name: 'Service', options: ['All'] },
    { name: 'Status', options: ['All'] },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {filters.map((filter, index) => (
        <div key={index} className="flex flex-col">
          <label className="text-sm font-medium text-gray-600 mb-1">{filter.name}</label>
          <div className="relative">
            <select className="w-full p-2 border border-gray-300 rounded-md appearance-none">
              {filter.options.map((option, i) => (
                <option key={i} value={option}>{option}</option>
              ))}
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          </div>
        </div>
      ))}
    </motion.div>
  );
};

export default Filters;
