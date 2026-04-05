import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  PlayIcon,
  SparklesIcon,
  RocketLaunchIcon,
  FireIcon,
  ChartBarIcon,
  UserGroupIcon,
  StarIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  BoltIcon,
  FilmIcon,
  MusicalNoteIcon,
  PhotoIcon,
  MicrophoneIcon
} from '@heroicons/react/24/outline';
import Confetti from 'react-confetti';

const LandingPage: React.FC = () => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [stats, setStats] = useState({
    videos: 0,
    views: 0,
    creators: 0,
    rating: 0
  });

  useEffect(() => {
    // Animate stats counting up
    const interval = setInterval(() => {
      setStats(prev => ({
        videos: Math.min(prev.videos + 234, 10000),
        views: Math.min(prev.views + 12000, 500000),
        creators: Math.min(prev.creators + 67, 50000),
        rating: Math.min(prev.rating + 0.02, 4.9)
      }));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: SparklesIcon,
      title: 'AI-Powered Script Generation',
      description: 'Our AI creates viral scripts that grab attention in the first 3 seconds.',
      color: 'text-electric-purple'
    },
    {
      icon: FilmIcon,
      title: 'Professional Video Editing',
      description: 'Automatic transitions, effects, and trending styles that make content pop.',
      color: 'text-neon-pink'
    },
    {
      icon: MusicalNoteIcon,
      title: 'Trending Music Library',
      description: 'Access thousands of copyright-free tracks, including Afrobeats and local hits.',
      color: 'text-bright-cyan'
    },
    {
      icon: MicrophoneIcon,
      title: 'AI Voice Generation',
      description: 'Choose from multiple AI voices or use your own for authentic content.',
      color: 'text-electric-purple'
    },
    {
      icon: PhotoIcon,
      title: 'Smart Image Integration',
      description: 'Upload your images or let AI find the perfect visuals for your content.',
      color: 'text-neon-pink'
    },
    {
      icon: BoltIcon,
      title: 'Lightning Fast Generation',
      description: 'Create professional TikTok videos in under 60 seconds.',
      color: 'text-bright-cyan'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah K.',
      role: 'Content Creator',
      content: 'VIRALGEN AI helped me grow from 1K to 100K followers in just 3 months!',
      rating: 5,
      avatar: '👩🏾‍💼'
    },
    {
      name: 'John M.',
      role: 'Business Owner',
      content: 'The AI scripts are incredible. My business videos get 10x more engagement now.',
      rating: 5,
      avatar: '👨🏼‍💼'
    },
    {
      name: 'Aisha L.',
      role: 'Dance Creator',
      content: 'Best investment I made for my TikTok career. The video quality is amazing!',
      rating: 5,
      avatar: '👩🏽‍🎨'
    }
  ];

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      features: [
        '3 videos per day',
        'HD quality',
        'Basic templates',
        'Standard music library',
        'VIRALGEN watermark'
      ],
      excluded: ['4K quality', 'Remove watermark', 'Premium templates'],
      cta: 'Start Free',
      popular: false
    },
    {
      name: 'Creator',
      price: '$5',
      period: '/month',
      features: [
        '20 videos per day',
        '4K quality',
        'All templates',
        'Full music library',
        'Remove watermark',
        'Priority generation',
        'Advanced effects'
      ],
      excluded: ['API access', 'White label'],
      cta: 'Start Creator',
      popular: true
    },
    {
      name: 'Pro',
      price: '$15',
      period: '/month',
      features: [
        'Unlimited videos',
        '4K quality',
        'Everything in Creator',
        'API access',
        'White label option',
        'Team collaboration',
        'Analytics dashboard',
        'Priority support'
      ],
      excluded: [],
      cta: 'Go Pro',
      popular: false
    }
  ];

  return (
    <div className="relative">
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={200}
        />
      )}

      {/* Hero Section — pt accounts for fixed Navbar (h-16) so trust badge isn’t tucked under it */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="absolute inset-0 animated-gradient-bg opacity-10" />
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <motion.div
              className="inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-2 rounded-full glass-morphism mb-6 sm:mb-8"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <FireIcon className="h-5 w-5 text-orange-500 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold leading-snug text-center tracking-wide">
                TRUSTED BY 50,000+ CREATORS
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold font-space mb-6">
              <span className="gradient-text">Create Viral TikTok Videos</span>
              <br />
              <span className="text-white">With AI</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              No Editing Skills Required.<br />
              Just Type. Upload. Go Viral.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/create" className="btn-primary text-lg px-8 py-4 inline-flex items-center">
                  <SparklesIcon className="h-5 w-5 mr-2" />
                  Start Creating Free
                  <ArrowRightIcon className="h-5 w-5 ml-2" />
                </Link>
              </motion.div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg px-8 py-4 inline-flex items-center"
              >
                <PlayIcon className="h-5 w-5 mr-2" />
                Watch Demo
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { label: 'Videos Created', value: `${stats.videos.toLocaleString()}+`, icon: FilmIcon },
                { label: 'TikTok Views', value: `${(stats.views / 1000).toFixed(0)}K+`, icon: ChartBarIcon },
                { label: 'Happy Creators', value: `${stats.creators.toLocaleString()}+`, icon: UserGroupIcon },
                { label: 'Star Rating', value: `${stats.rating.toFixed(1)}/5`, icon: StarIcon }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-morphism p-6 rounded-2xl"
                >
                  <stat.icon className="h-8 w-8 text-electric-purple mb-2 mx-auto" />
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-space mb-4">
              <span className="gradient-text">Powerful AI Features</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Everything you need to create viral TikTok content in one platform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-morphism p-8 rounded-2xl card-hover group"
              >
                <feature.icon className={`h-12 w-12 ${feature.color} mb-4 group-hover:scale-110 transition-transform`} />
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-space mb-4">
              <span className="gradient-text">Loved by Creators</span>
            </h2>
            <p className="text-xl text-gray-300">See what our users are saying</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-morphism p-8 rounded-2xl"
              >
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-3">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-semibold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 italic">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-space mb-4">
              <span className="gradient-text">Simple, Transparent Pricing</span>
            </h2>
            <p className="text-xl text-gray-300">Choose the plan that fits your needs</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass-morphism p-8 rounded-2xl relative ${
                  plan.popular ? 'neon-border' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-electric-purple to-neon-pink text-white px-4 py-1 rounded-full text-sm font-semibold">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-300">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                  {plan.excluded.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-500 opacity-50">
                      <span className="h-5 w-5 mr-2 flex-shrink-0 text-center">✕</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/pricing"
                  className={`w-full text-center py-3 rounded-full font-semibold transition-all ${
                    plan.popular
                      ? 'btn-primary'
                      : 'btn-outline'
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">Special plan for African creators</p>
            <div className="inline-flex items-center glass-morphism px-6 py-3 rounded-full">
              <span className="text-2xl font-bold text-green-400 mr-2">$2/month</span>
              <span className="text-gray-300">Africa Special Plan</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-morphism p-12 rounded-3xl neon-border"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-space mb-4">
              <span className="gradient-text">Ready to Go Viral?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of creators who are already making viral TikToks with VIRALGEN AI
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowConfetti(true)}
            >
              <Link to="/create" className="btn-primary text-lg px-8 py-4 inline-flex items-center">
                <RocketLaunchIcon className="h-5 w-5 mr-2" />
                Start Creating Your First Video
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </motion.div>

            <p className="text-sm text-gray-400 mt-4">
              No credit card required • 3 free videos every day
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
