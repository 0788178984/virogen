import React from 'react';
import { motion } from 'framer-motion';

const Library: React.FC = () => {
  const videos = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    title: `My Video ${i + 1}`,
    created: `${i + 1} days ago`,
    views: Math.floor(Math.random() * 10000),
    thumbnail: `Video ${i + 1}`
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
            <span className="gradient-text">My Library</span>
          </h1>
          <p className="text-xl text-gray-300">All your created videos in one place</p>
        </motion.div>

        <div className="glass-morphism p-6 rounded-2xl mb-8">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <button className="btn-secondary px-4 py-2">Grid View</button>
              <button className="btn-secondary px-4 py-2">List View</button>
            </div>
            <select className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white">
              <option>Sort by Date</option>
              <option>Sort by Views</option>
              <option>Sort by Favorites</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass-morphism rounded-2xl overflow-hidden card-hover"
            >
              <div className="aspect-video bg-gradient-to-br from-electric-purple to-neon-pink relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-white">▶</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white mb-1">{video.title}</h3>
                <p className="text-sm text-gray-400 mb-2">{video.created}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">{video.views.toLocaleString()} views</span>
                  <div className="flex gap-2">
                    <button className="text-electric-purple hover:text-electric-purple/80">
                      Download
                    </button>
                    <button className="text-red-400 hover:text-red-400/80">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Library;
