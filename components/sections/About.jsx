'use client';
import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Accessible Innovation',
      description: 'Making enterprise AI affordable and approachable for small businesses',
    },
    {
      title: 'Local Expertise',
      description: 'Personal service with deep understanding of small business challenges',
    },
    {
      title: 'Transparent Pricing',
      description: 'Clear, fair pricing with no hidden costs or long-term contracts',
    },
    {
      title: 'Proven Results',
      description: 'Track record of delivering measurable improvements and ROI',
    },
  ];

  return (
    <section id="about" className="section relative bg-white overflow-hidden">
      {/* Diagonal Background Accent */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ x: '-100%' }}
          whileInView={{ x: '0%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-blue-50 to-orange-50 transform skew-x-12 origin-top-right"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
              <Award className="w-4 h-4" />
              <span className="text-sm font-semibold">About MG Professional Solutions</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Empowering Small Businesses with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">
                Big Technology
              </span>
            </h2>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="text-lg">
                We believe small businesses deserve the same technological advantages as Fortune
                500 companies. That's why we've made it our mission to bring enterprise-level AI,
                automation, and IT solutions within reach.
              </p>

              <p>
                Our team combines deep technical expertise with a genuine understanding of small
                business operations. We don't just implement technology - we partner with you to
                transform how you work, compete, and grow.
              </p>

              <p>
                Every solution is tailored to your specific needs, budget, and goals. No
                cookie-cutter packages, no over-engineering, no tech jargon. Just practical,
                powerful tools that deliver real results.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{value.title}</h4>
                    <p className="text-sm text-gray-600">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Large Quote/Statement */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 shadow-xl overflow-hidden"
            >
              {/* Background Pattern */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                }}
              />

              <div className="relative z-10">
                <div className="text-5xl text-blue-300 mb-4 font-serif">"</div>
                <p className="text-white text-lg leading-relaxed mb-4">
                  Technology should work for you, not against you. We make that happen.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">MG</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">MG Professional Solutions</div>
                    <div className="text-blue-200 text-sm">Your Technology Partner</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
