import React from 'react';
import { motion } from 'framer-motion';
import { 
  FilmIcon,
  EyeIcon,
  FireIcon,
  ClockIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';

const Analytics: React.FC = () => {
  const stats = [
    { label: 'Total Videos', value: '156', change: '+12%', icon: FilmIcon },
    { label: 'Total Views', value: '2.3M', change: '+23%', icon: EyeIcon },
    { label: 'Viral Videos', value: '23', change: '+8%', icon: FireIcon },
    { label: 'Avg. Watch Time', value: '45s', change: '+5%', icon: ClockIcon }
  ];

  const chartData = [
    { month: 'Jan', videos: 12, views: 45000 },
    { month: 'Feb', videos: 18, views: 67000 },
    { month: 'Mar', videos: 24, views: 89000 },
    { month: 'Apr', videos: 32, views: 123000 },
    { month: 'May', videos: 28, views: 98000 },
    { month: 'Jun', videos: 42, views: 156000 }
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
            <span className="gradient-text">Analytics Dashboard</span>
          </h1>
          <p className="text-xl text-gray-300">Track your video performance and growth</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-morphism p-6 rounded-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="h-8 w-8 text-electric-purple" />
                <span className="text-sm text-green-400 font-semibold">{stat.change}</span>
              </div>
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Videos Over Time Chart */}
          <div className="glass-morphism p-8 rounded-2xl">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <ArrowTrendingUpIcon className="h-6 w-6 text-electric-purple mr-2" />
              Videos Created Over Time
            </h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {chartData.map((data, index) => (
                <div key={data.month} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-gradient-to-t from-electric-purple to-neon-pink rounded-t-lg"
                    style={{ height: `${(data.videos / 50) * 100}%` }}
                  />
                  <span className="text-xs text-gray-400 mt-2">{data.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Performing Videos */}
          <div className="glass-morphism p-8 rounded-2xl">
            <h3 className="text-xl font-semibold text-white mb-6">Top Performing Videos</h3>
            <div className="space-y-4">
              {[
                { title: '5 Tips to Make Money Online', views: '234K', score: 95 },
                { title: 'Ugandan Street Food Tour', views: '189K', score: 88 },
                { title: 'Dance Challenge 2024', views: '156K', score: 92 },
                { title: 'Tech Tips for Beginners', views: '123K', score: 79 }
              ].map((video, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div>
                    <h4 className="font-medium text-white text-sm">{video.title}</h4>
                    <p className="text-xs text-gray-400">{video.views} views</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-electric-purple">{video.score}</div>
                    <div className="text-xs text-gray-400">Score</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Most Used Templates */}
          <div className="glass-morphism p-8 rounded-2xl">
            <h3 className="text-xl font-semibold text-white mb-6">Most Used Templates</h3>
            <div className="space-y-3">
              {[
                { template: 'Viral Trending', usage: 45 },
                { template: 'Cinematic', usage: 32 },
                { template: 'High Energy', usage: 28 },
                { template: 'Comedy', usage: 21 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-gray-300">{item.template}</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-white/10 rounded-full h-2 mr-2">
                      <div 
                        className="bg-gradient-to-r from-electric-purple to-neon-pink h-2 rounded-full"
                        style={{ width: `${(item.usage / 50) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-400">{item.usage}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Most Used Music */}
          <div className="glass-morphism p-8 rounded-2xl">
            <h3 className="text-xl font-semibold text-white mb-6">Most Used Music</h3>
            <div className="space-y-3">
              {[
                { track: 'Afrobeats Mix 2024', usage: 38 },
                { track: 'Viral Comedy Audio', usage: 29 },
                { track: 'Trending Dance Song', usage: 25 },
                { track: 'Motivational Beat', usage: 18 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm">{item.track}</span>
                  <span className="text-sm text-electric-purple">{item.usage} times</span>
                </div>
              ))}
            </div>
          </div>

          {/* Best Video Styles */}
          <div className="glass-morphism p-8 rounded-2xl">
            <h3 className="text-xl font-semibold text-white mb-6">Best Video Styles</h3>
            <div className="space-y-3">
              {[
                { style: 'Fast Cuts', performance: 92 },
                { style: 'Bold Text', performance: 88 },
                { style: 'Smooth Transitions', performance: 85 },
                { style: 'Trending Effects', performance: 79 }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-gray-300">{item.style}</span>
                  <div className="flex items-center">
                    <span className="text-sm text-green-400 font-semibold">{item.performance}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
