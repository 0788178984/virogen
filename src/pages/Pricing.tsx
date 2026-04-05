import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Perfect for trying out VIRALGEN AI',
      features: [
        '3 videos per day',
        'HD quality (1080p)',
        'Basic templates',
        'Standard music library',
        'VIRALGEN watermark',
        'Community support'
      ],
      excluded: [
        '4K quality',
        'Remove watermark',
        'Premium templates',
        'Priority generation',
        'Advanced effects',
        'Custom fonts'
      ],
      cta: 'Start Free',
      popular: false,
      color: 'from-gray-600 to-gray-700'
    },
    {
      name: 'Creator',
      price: '$5',
      period: '/month',
      description: 'For serious content creators',
      features: [
        '20 videos per day',
        '4K quality',
        'All templates',
        'Full music library',
        'Remove watermark',
        'Priority generation',
        'Advanced effects',
        'Custom fonts',
        'Email support'
      ],
      excluded: [
        'API access',
        'White label',
        'Team collaboration',
        'Analytics dashboard',
        'Priority support',
        'Early access'
      ],
      cta: 'Start Creator',
      popular: true,
      color: 'from-electric-purple to-neon-pink'
    },
    {
      name: 'Pro',
      price: '$15',
      period: '/month',
      description: 'For professionals and teams',
      features: [
        'Unlimited videos',
        '4K quality',
        'Everything in Creator',
        'API access',
        'White label option',
        'Team collaboration',
        'Analytics dashboard',
        'Priority support',
        'Early access to new features',
        'Custom integrations'
      ],
      excluded: [],
      cta: 'Go Pro',
      popular: false,
      color: 'from-bright-cyan to-electric-purple'
    },
    {
      name: 'Africa Special',
      price: '$2',
      period: '/month',
      description: 'Special plan for African creators',
      features: [
        '10 videos per day',
        'HD quality',
        'All templates',
        'Full music library',
        'Remove watermark',
        'Priority generation',
        'Local payment methods',
        'Africa-focused trends'
      ],
      excluded: [
        '4K quality',
        'API access',
        'White label',
        'Team collaboration',
        'Analytics'
      ],
      cta: 'Get Africa Plan',
      popular: false,
      color: 'from-green-500 to-green-600'
    }
  ];

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-space mb-4">
            <span className="gradient-text">Simple, Transparent Pricing</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose the perfect plan for your content creation needs. No hidden fees.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass-morphism p-8 rounded-2xl relative ${
                plan.popular ? 'neon-border' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className={`bg-gradient-to-r ${plan.color} text-white px-4 py-1 rounded-full text-sm font-semibold`}>
                    MOST POPULAR
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                <span className="text-gray-400">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start text-gray-300">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
                {plan.excluded.map((feature) => (
                  <li key={feature} className="flex items-start text-gray-500 opacity-50">
                    <span className="h-5 w-5 mr-2 flex-shrink-0 text-center mt-0.5">✕</span>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-full font-semibold transition-all ${
                plan.popular
                  ? 'btn-primary'
                  : 'btn-outline'
              }`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Payment Methods */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-morphism p-8 rounded-2xl"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Payment Methods We Accept
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Paystack', methods: 'MTN Mobile Money, Airtel Money, Cards' },
              { name: 'PayPal', methods: 'Global payments' },
              { name: 'Credit/Debit', methods: 'Visa, Mastercard, etc.' },
              { name: 'Crypto', methods: 'USDT, Bitcoin' }
            ].map((payment) => (
              <div key={payment.name} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-electric-purple to-neon-pink rounded-xl mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-1">{payment.name}</h3>
                <p className="text-xs text-gray-400">{payment.methods}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <h2 className="text-3xl font-bold gradient-text mb-8">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                q: 'Can I change my plan anytime?',
                a: 'Yes! You can upgrade or downgrade your plan at any time.'
              },
              {
                q: 'Do you offer refunds?',
                a: 'We offer a 7-day money-back guarantee for all paid plans.'
              },
              {
                q: 'Is there a free trial?',
                a: 'The free plan includes 3 videos per day forever, no credit card required.'
              },
              {
                q: 'What video formats are supported?',
                a: 'All videos are exported in MP4 format, optimized for TikTok.'
              }
            ].map((faq, index) => (
              <div key={index} className="glass-morphism p-6 rounded-xl text-left">
                <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-gray-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Pricing;
