'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';

const data = [
  { name: 'Apr 22', FAIL: 0, PASS: 0, 'MUTED (PASS)': 0, 'MUTED (FAIL)': 0, 'MUTED (MANUAL)': 0, MANUAL: 0 },
  { name: 'Apr 23', FAIL: 0, PASS: 0, 'MUTED (PASS)': 0, 'MUTED (FAIL)': 0, 'MUTED (MANUAL)': 0, MANUAL: 0 },
  { name: 'Apr 24', FAIL: 0, PASS: 0, 'MUTED (PASS)': 0, 'MUTED (FAIL)': 0, 'MUTED (MANUAL)': 0, MANUAL: 0 },
  { name: 'Apr 25', FAIL: 200, PASS: 1000, 'MUTED (PASS)': 100, 'MUTED (FAIL)': 50, 'MUTED (MANUAL)': 20, MANUAL: 10 },
  { name: 'Apr 26', FAIL: 0, PASS: 0, 'MUTED (PASS)': 0, 'MUTED (FAIL)': 0, 'MUTED (MANUAL)': 0, MANUAL: 0 },
  { name: 'Apr 27', FAIL: 50, PASS: 100, 'MUTED (PASS)': 20, 'MUTED (FAIL)': 10, 'MUTED (MANUAL)': 5, MANUAL: 2 },
  { name: 'Apr 28', FAIL: 60, PASS: 120, 'MUTED (PASS)': 25, 'MUTED (FAIL)': 15, 'MUTED (MANUAL)': 8, MANUAL: 4 },
  { name: 'Apr 29', FAIL: 70, PASS: 140, 'MUTED (PASS)': 30, 'MUTED (FAIL)': 20, 'MUTED (MANUAL)': 10, MANUAL: 5 },
];

const SecurityPostureLineChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white p-6 rounded-lg shadow-md"
    >
      <h2 className="text-xl font-bold mb-4">Security Posture Evolution (Last 7 days)</h2>
      <LineChart
        width={800}
        height={400}
        data={data}
        margin={{
          top: 5, right: 30, left: 20, bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="FAIL" stroke="#ff4d4d" />
        <Line type="monotone" dataKey="PASS" stroke="#00df9a" />
        <Line type="monotone" dataKey="MUTED (PASS)" stroke="#ff9f40" />
        <Line type="monotone" dataKey="MUTED (FAIL)" stroke="#8a3ffc" />
        <Line type="monotone" dataKey="MUTED (MANUAL)" stroke="#3b82f6" />
        <Line type="monotone" dataKey="MANUAL" stroke="#1a202c" />
      </LineChart>
    </motion.div>
  );
};

export default SecurityPostureLineChart;
