'use client';
import { motion } from 'framer-motion';
import { Bot, Workflow, Globe, Server, ArrowUpRight } from 'lucide-react';
import { scrollToSection } from '@/utils/scrollTo';

export default function Services() {
  const services = [
    {
      icon: Bot,
      title: 'AI Technologies & Solutions',
      description:
        'Deploy intelligent chatbots, predictive analytics, and machine learning models that understand your business and serve your customers 24/7.',
      features: ['AI Chatbots', 'Predictive Analytics', 'Natural Language Processing'],
      gradient: 'from-blue-600 to-blue-800',
      accentColor: 'text-blue-400',
      bgAccent: 'bg-blue-500/10',
    },
    {
      icon: Workflow,
      title: 'Process Automation',
      description:
        'Eliminate repetitive tasks and human error. Automate workflows from data entry to customer communications, freeing your team for strategic work.',
      features: ['Workflow Automation', 'Data Processing', 'Task Scheduling'],
      gradient: 'from-orange-500 to-orange-700',
      accentColor: 'text-orange-400',
      bgAccent: 'bg-orange-500/10',
    },
    {
      icon: Globe,
      title: 'Web Development',
      description:
        'Modern, responsive websites and web applications that engage customers and drive conversions. Built with cutting-edge technology.',
      features: ['Responsive Design', 'E-commerce', 'Custom Web Apps'],
      gradient: 'from-blue-500 to-blue-700',
      accentColor: 'text-blue-300',
      bgAccent: 'bg-blue-500/10',
    },
    {
      icon: Server,
      title: 'IT Services & Support',
      description:
        'Comprehensive infrastructure management, cloud solutions, and technical support. Keep your technology running smoothly, always.',
      features: ['Cloud Infrastructure', 'System Monitoring', '24/7 Support'],
      gradient: 'from-blue-400 to-blue-600',
      accentColor: 'text-blue-200',
      bgAccent: 'bg-blue-400/10',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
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
    <section id="services" className="section relative bg-gray-50 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-blue-100 to-transparent opacity-40 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-orange-100 to-transparent opacity-40 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-1 bg-gradient-to-r from-blue-600 to-orange-500 mb-4"
            />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Enterprise-grade solutions tailored for small business success
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Card Header with Icon */}
              <div className={`relative h-48 bg-gradient-to-br ${service.gradient} p-6`}>
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12" />

                {/* Icon */}
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4"
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white leading-tight">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <div className={`w-1.5 h-1.5 rounded-full ${service.bgAccent} mr-2`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <div className="flex items-center space-x-2 text-sm font-semibold">
                  <span className={service.accentColor}>Learn More</span>
                  <ArrowUpRight
                    className={`w-4 h-4 ${service.accentColor} group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform`}
                  />
                </div>
              </div>

              {/* Hover Accent */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} origin-left`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">
            Not sure which service fits your needs?
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="btn btn-primary"
          >
            Schedule a Free Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
}
