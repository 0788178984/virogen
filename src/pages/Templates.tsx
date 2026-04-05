import React from 'react';
import { motion } from 'framer-motion';

const Templates: React.FC = () => {
  const templates = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `Template ${i + 1}`,
    category: ['Entertainment', 'Education', 'Business', 'Music'][i % 4],
    uses: Math.floor(Math.random() * 10000) + 1000
  }));

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-space mb-4">
            <span className="gradient-text">Video Templates</span>
          </h1>
          <p className="text-xl text-gray-300">Choose from 50+ pre-made templates</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass-morphism rounded-2xl overflow-hidden card-hover"
            >
              <div className="aspect-video bg-gradient-to-br from-electric-purple to-neon-pink" />
              <div className="p-4">
                <h3 className="font-semibold text-white mb-1">{template.name}</h3>
                <p className="text-sm text-gray-400 mb-2">{template.category}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">{template.uses.toLocaleString()} uses</span>
                  <button className="text-sm text-electric-purple hover:text-electric-purple/80">
                    Use Template →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Templates;
