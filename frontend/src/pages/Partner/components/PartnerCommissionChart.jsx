// src/pages/Partner/components/PartnerCommissionChart.jsx
import React from 'react';
import { motion } from 'framer-motion';

const PartnerCommissionChart = ({ data }) => {
  const defaultData = [
    { month: 'Jan', amount: 120 },
    { month: 'Feb', amount: 180 },
    { month: 'Mar', amount: 150 },
    { month: 'Apr', amount: 220 },
    { month: 'May', amount: 280 },
    { month: 'Jun', amount: 250 },
  ];

  const chartData = data || defaultData;
  const maxValue = Math.max(...chartData.map(d => d.amount));

  return (
    <div className="h-48">
      <div className="flex items-end justify-between h-40 gap-2">
        {chartData.map((item, index) => {
          const height = (item.amount / maxValue) * 100;
          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-1">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.8, delay: index * 0.05 }}
                className="w-full max-w-12 bg-gradient-to-t from-primary-400 to-secondary-400 rounded-t-lg relative group"
                style={{ height: `${height}%` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity glass px-2 py-0.5 rounded text-xs text-text-primary whitespace-nowrap">
                  ${item.amount}
                </div>
              </motion.div>
              <span className="text-xs text-text-secondary">{item.month}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PartnerCommissionChart;