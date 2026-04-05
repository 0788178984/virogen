import React from 'react';
import { motion } from 'framer-motion';

const VideoResult: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-space mb-4">
            <span className="gradient-text">Your Video is Ready!</span>
          </h1>
          <p className="text-xl text-gray-300">Download and share your viral TikTok video</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="glass-morphism p-8 rounded-2xl">
            <div className="aspect-video bg-gradient-to-br from-electric-purple to-neon-pink rounded-lg mb-6" />
            <div className="flex gap-4">
              <button className="btn-primary flex-1">Download MP4</button>
              <button className="btn-secondary flex-1">Share to TikTok</button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-morphism p-6 rounded-2xl">
              <h3 className="text-xl font-semibold text-white mb-4">AI Viral Score</h3>
              <div className="text-4xl font-bold gradient-text mb-2">92/100</div>
              <p className="text-gray-400">High chance of going viral! 🚀</p>
            </div>

            <div className="glass-morphism p-6 rounded-2xl">
              <h3 className="text-xl font-semibold text-white mb-4">Suggested Hashtags</h3>
              <div className="flex flex-wrap gap-2">
                {['#viral', '#tiktok', '#fyp', '#trending', '#viralvideo', '#contentcreator'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-electric-purple/20 rounded-full text-sm text-electric-purple">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-morphism p-6 rounded-2xl">
              <h3 className="text-xl font-semibold text-white mb-4">Best Time to Post</h3>
              <p className="text-gray-300">7PM - 10PM Uganda time</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoResult;
