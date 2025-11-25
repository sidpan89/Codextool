'use client';

import { FiGrid, FiCheckCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Sidebar = () => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-center h-20 border-b border-gray-700">
        <h1 className="text-2xl font-bold">PROWLER</h1>
      </div>
      <nav className="flex-1 mt-8">
        <ul>
          <motion.li
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md cursor-pointer flex items-center"
          >
            <FiGrid className="mr-3" />
            Overview
          </motion.li>
          <motion.li
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 mt-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md cursor-pointer flex items-center"
          >
            <FiCheckCircle className="mr-3" />
            Compliance
          </motion.li>
        </ul>
      </nav>
      <div className="h-20 border-t border-gray-700 flex items-center justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="bg-prowler-green text-white font-bold py-2 px-4 rounded"
        >
          SUBSCRIBE TO PROWLER SAAS
        </motion.button>
      </div>
    </div>
  );
};

export default Sidebar;
