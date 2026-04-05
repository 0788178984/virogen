import React from 'react';
import { motion } from 'framer-motion';

const Trending: React.FC = () => {
  const trends = [
    { type: 'sound', title: 'Afrobeats Mix 2024', uses: '2.3M', emoji: '🎵' },
    { type: 'hashtag', title: '#DanceChallenge2024', uses: '1.8M', emoji: '#️⃣' },
    { type: 'style', title: 'Quick Cut Transitions', uses: '956K', emoji: '✨' },
    { type: 'topic', title: 'Ugandan Street Food', uses: '745K', emoji: '🍕' },
    { type: 'sound', title: 'Viral Comedy Audio', uses: '623K', emoji: '🎵' },
    { type: 'hashtag', title: '#TechTips', uses: '512K', emoji: '#️⃣' },
    { type: 'style', title: 'Glitch Effects', uses: '434K', emoji: '🎬' },
    { type: 'topic', title: 'Fitness Motivation', uses: '398K', emoji: '💪' }
  ];

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-space mb-4">
            <span className="gradient-text">Trending Now</span>
          </h1>
          <p className="text-xl text-gray-300">Stay ahead with the latest TikTok trends</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="glass-morphism p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="text-3xl mr-3">🇺🇬</span>
              Uganda Trends
            </h2>
            <div className="space-y-4">
              {trends.slice(0, 4).map((trend, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{trend.emoji}</span>
                    <div>
                      <h3 className="font-semibold text-white">{trend.title}</h3>
                      <p className="text-sm text-gray-400 capitalize">{trend.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-electric-purple">{trend.uses}</div>
                    <div className="text-xs text-gray-400">uses</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-morphism p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="text-3xl mr-3">🌍</span>
              Global Trends
            </h2>
            <div className="space-y-4">
              {trends.slice(4, 8).map((trend, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{trend.emoji}</span>
                    <div>
                      <h3 className="font-semibold text-white">{trend.title}</h3>
                      <p className="text-sm text-gray-400 capitalize">{trend.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-neon-pink">{trend.uses}</div>
                    <div className="text-xs text-gray-400">uses</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-morphism p-8 rounded-2xl text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Updated Every 24 Hours</h2>
          <p className="text-gray-300 mb-6">
            Our AI analyzes TikTok trends to keep you updated with what's viral right now
          </p>
          <button className="btn-primary">
            Use These Trends in My Video
          </button>
        </div>
      </div>
    </div>
  );
};

export default Trending;
