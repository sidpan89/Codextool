'use client';

import { motion } from 'framer-motion';
import { IconType } from 'react-icons';

interface SummaryCardProps {
  Icon: IconType;
  title: string;
  stats: { label: string; value: number; color?: string }[];
}

const SummaryCard = ({ Icon, title, stats }: SummaryCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-lg shadow-md"
    >
      <div className="flex items-center mb-4">
        <Icon className="text-3xl mr-3" />
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      <div>
        {stats.map((stat, index) => (
          <div key={index} className="flex justify-between items-center py-1">
            <span className="text-gray-600">{stat.label}</span>
            <span className={`font-bold ${stat.color || ''}`}>{stat.value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SummaryCard;
