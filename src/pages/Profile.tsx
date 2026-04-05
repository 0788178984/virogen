import React from 'react';
import { motion } from 'framer-motion';
import { UserCircleIcon, CameraIcon } from '@heroicons/react/24/outline';

const Profile: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-space mb-4">
            <span className="gradient-text">My Profile</span>
          </h1>
          <p className="text-xl text-gray-300">Manage your account settings</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <div className="glass-morphism p-8 rounded-2xl text-center">
              <div className="relative inline-block mb-4">
                <UserCircleIcon className="h-24 w-24 text-electric-purple mx-auto" />
                <button className="absolute bottom-0 right-0 p-2 bg-electric-purple rounded-full">
                  <CameraIcon className="h-4 w-4 text-white" />
                </button>
              </div>
              <h2 className="text-xl font-semibold text-white mb-1">John Doe</h2>
              <p className="text-gray-400 text-sm mb-4">john.doe@example.com</p>
              <button className="btn-secondary w-full">Change Photo</button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="glass-morphism p-8 rounded-2xl">
              <h3 className="text-xl font-semibold text-white mb-6">Personal Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Display Name</label>
                  <input
                    type="text"
                    defaultValue="John Doe"
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
                  <textarea
                    rows={3}
                    defaultValue="Content creator passionate about viral videos"
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">TikTok Username</label>
                  <input
                    type="text"
                    placeholder="@johndoe"
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Country</label>
                  <select className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple">
                    <option>Uganda</option>
                    <option>Kenya</option>
                    <option>Nigeria</option>
                    <option>South Africa</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="glass-morphism p-8 rounded-2xl">
              <h3 className="text-xl font-semibold text-white mb-6">Social Media Links</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Instagram</label>
                  <input
                    type="text"
                    placeholder="@username"
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">YouTube</label>
                  <input
                    type="text"
                    placeholder="channel URL"
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-electric-purple"
                  />
                </div>
              </div>
            </div>

            <div className="glass-morphism p-8 rounded-2xl">
              <h3 className="text-xl font-semibold text-white mb-6">Preferences</h3>
              <div className="space-y-4">
                <label className="flex items-center justify-between">
                  <span className="text-gray-300">Email Notifications</span>
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-electric-purple" />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-gray-300">Push Notifications</span>
                  <input type="checkbox" className="w-5 h-5 text-electric-purple" />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-gray-300">Public Profile</span>
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-electric-purple" />
                </label>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="btn-primary flex-1">Save Changes</button>
              <button className="btn-secondary flex-1">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
