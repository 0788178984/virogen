import React from 'react';
import { motion } from 'framer-motion';

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-space mb-4">
            <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-xl text-gray-300">Your video creation hub</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Videos This Month', value: '24', change: '+12%' },
            { label: 'Total Downloads', value: '1,234', change: '+8%' },
            { label: 'Credits Remaining', value: '156', change: '-2%' },
            { label: 'Trending Score', value: '89/100', change: '+5%' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-morphism p-6 rounded-2xl"
            >
              <h3 className="text-sm text-gray-400 mb-2">{stat.label}</h3>
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-green-400">{stat.change}</div>
            </motion.div>
          ))}
        </div>

        <div className="glass-morphism p-8 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">Recent Videos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass-morphism p-4 rounded-xl">
                <div className="aspect-video bg-gradient-to-br from-electric-purple to-neon-pink rounded-lg mb-3" />
                <h3 className="font-semibold text-white mb-1">Video {i}</h3>
                <p className="text-sm text-gray-400">Created 2 days ago</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
