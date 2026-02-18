'use client';
import { motion } from 'framer-motion';
import {
  Clock,
  TrendingUp,
  Shield,
  Zap,
  Puzzle,
  Rocket,
  DollarSign,
  Users,
  Target,
  Award,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { scrollToSection } from '@/utils/scrollTo';

export default function Benefits() {
  const benefits = [
    {
      icon: Clock,
      title: 'Save Time & Money',
      description:
        'Automate repetitive tasks and eliminate manual errors. Reclaim hours every week while reducing operational costs by up to 40%.',
      color: 'blue',
      gradient: 'from-blue-500 to-blue-700',
    },
    {
      icon: TrendingUp,
      title: 'Scale Without Growing Pains',
      description:
        'Handle 2x, 5x, even 10x the workload without proportionally increasing headcount. Our systems grow with you seamlessly.',
      color: 'orange',
      gradient: 'from-orange-500 to-orange-700',
    },
    {
      icon: Target,
      title: 'Stay Competitive',
      description:
        'Level the playing field against larger competitors. Access the same AI and automation tools used by industry leaders.',
      color: 'blue',
      gradient: 'from-blue-600 to-blue-800',
    },
    {
      icon: Shield,
      title: 'Expert Support',
      description:
        '24/7 monitoring and rapid response support. We ensure your systems run smoothly so you can focus on running your business.',
      color: 'blue',
      gradient: 'from-blue-400 to-blue-600',
    },
    {
      icon: Puzzle,
      title: 'Custom Solutions',
      description:
        'No one-size-fits-all packages. Every solution is tailored to your unique workflows, goals, and budget.',
      color: 'orange',
      gradient: 'from-orange-400 to-orange-600',
    },
    {
      icon: Rocket,
      title: 'Fast Implementation',
      description:
        'See results in weeks, not months. Our proven methodology gets you up and running quickly with minimal disruption.',
      color: 'blue',
      gradient: 'from-blue-300 to-blue-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="benefits" className="section relative bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        {/* Gradient Orbs */}
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-blue-600 rounded-full filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-orange-600 rounded-full filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="inline-flex items-center space-x-2 bg-blue-600/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-5 py-2 mb-6"
          >
            <Award className="w-5 h-5 text-blue-400" />
            <span className="text-blue-200 font-semibold">Why Choose Us</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Transformative Benefits
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">
              Real Results
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See measurable improvements in efficiency, cost savings, and competitive advantage
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 overflow-hidden"
            >
              {/* Background Gradient on Hover */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.1 }}
                className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient}`}
              />

              {/* Icon */}
              <div className="relative z-10 mb-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`inline-flex w-14 h-14 bg-gradient-to-br ${benefit.gradient} rounded-xl items-center justify-center shadow-lg`}
                >
                  <benefit.icon className="w-7 h-7 text-white" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-300 leading-relaxed text-sm">{benefit.description}</p>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-bl-full" />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative bg-gradient-to-r from-blue-600 to-orange-600 rounded-3xl p-8 md:p-12 overflow-hidden"
        >
          {/* Background Pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 3px 3px, white 2px, transparent 2px)`,
              backgroundSize: '30px 30px',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left - Text */}
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Business?
              </h3>
              <p className="text-blue-100 text-lg mb-6">
                Join small businesses already leveraging AI and automation to compete at the
                highest level.
              </p>

              <ul className="space-y-3 mb-6">
                {[
                  'Free initial consultation',
                  'Custom solution design',
                  'Transparent pricing',
                  'Fast implementation',
                ].map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="flex items-center space-x-3 text-white"
                  >
                    <CheckCircle className="w-5 h-5 text-green-300 flex-shrink-0" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Right - CTA Button */}
            <div className="flex flex-col items-center md:items-end space-y-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="group w-full md:w-auto bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg shadow-2xl hover:shadow-white/50 transition-all duration-300 hover:scale-105"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Get Your Free Consultation</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <p className="text-blue-100 text-sm">No commitment required • 30-minute call</p>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
