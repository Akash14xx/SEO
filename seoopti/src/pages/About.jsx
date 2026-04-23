import { motion } from 'framer-motion';
import { 
  Zap, 
  Target, 
  Users, 
  Globe, 
  Rocket,
  Heart,
  Mail,
  MapPin,
  Phone
} from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const values = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Innovation First",
      description: "We're constantly pushing the boundaries of what's possible with AI in SEO"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Results Driven",
      description: "Every feature we build is designed to deliver measurable improvements"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "User Centric",
      description: "We put our users first, building tools that are powerful yet intuitive"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Impact",
      description: "Helping businesses worldwide improve their online presence"
    }
  ];

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "CEO & Co-founder",
      bio: "Former AI researcher with 10+ years in SEO technology",
      image: "SC"
    },
    {
      name: "Michael Rodriguez",
      role: "CTO & Co-founder",
      bio: "Ex-Google engineer specializing in search algorithms",
      image: "MR"
    },
    {
      name: "Dr. James Wilson",
      role: "Head of AI Research",
      bio: "PhD in Machine Learning, published 20+ papers on NLP",
      image: "JW"
    },
    {
      name: "Emily Zhang",
      role: "Lead Product Designer",
      bio: "Award-winning designer focused on user experience",
      image: "EZ"
    }
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 particle-bg overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse-slow" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">About SEOopti</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We're on a mission to democratize SEO through artificial intelligence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="glass-card p-8 md:p-10 hover:neon-glow transition-all"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-6">
                <Rocket className="w-8 h-8 text-cyan-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                To empower businesses of all sizes with enterprise-level SEO capabilities through 
                artificial intelligence. We believe that great SEO shouldn't be limited to those 
                who can afford expensive agencies or have deep technical expertise.
              </p>
              <div className="mt-6 h-1 w-20 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full" />
            </motion.div>

            <motion.div
              className="glass-card p-8 md:p-10 hover:neon-glow transition-all"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-cyan-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                A future where AI seamlessly integrates with SEO to create websites that are 
                automatically optimized for both search engines and users. We're building the 
                infrastructure for the next generation of search.
              </p>
              <div className="mt-6 h-1 w-20 bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="py-20 bg-dark-400 relative overflow-hidden">
        <div className="absolute inset-0 mesh-bg opacity-20" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="gradient-text">Why SEOopti Exists</span>
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed">
              Traditional SEO tools require manual analysis and interpretation. We founded SEOopti 
              to change that. Our AI doesn't just identify issues—it fixes them automatically, 
              learns from successes, and continuously adapts to search engine algorithm changes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Our Core Values</span>
            </h2>
            <p className="text-xl text-gray-400">The principles that guide everything we do</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="glass-card p-8 text-center hover:neon-glow transition-all group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-teal-500/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <div className="text-cyan-400">{value.icon}</div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-dark-400 relative overflow-hidden">
        <div className="absolute inset-0 mesh-bg opacity-20" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Meet Our Team</span>
            </h2>
            <p className="text-xl text-gray-400">The brilliant minds behind the AI</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="glass-card p-8 text-center hover:neon-glow transition-all group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative mb-6">
                  <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl font-bold text-white">{member.image}</span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center backdrop-blur-sm border border-cyan-400/30">
                    <span className="text-xs text-cyan-400">AI</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-cyan-400 font-medium mb-3">{member.role}</p>
                <p className="text-sm text-gray-400 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="glass-card p-8 md:p-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  <span className="gradient-text">Get in Touch</span>
                </h2>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                  Have questions about SEOopti? We'd love to hear from you. Our team is ready to help you boost your SEO game.
                </p>
                
                <div className="space-y-6">
                  <motion.div 
                    className="flex items-center space-x-5 group cursor-pointer"
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-cyan-500/20 to-teal-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Mail className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Email</p>
                      <p className="font-medium text-lg">hello@seoopti.com</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="flex items-center space-x-5 group cursor-pointer"
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-cyan-500/20 to-teal-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Phone className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Phone</p>
                      <p className="font-medium text-lg">+1 (800) 123-4567</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="flex items-center space-x-5 group cursor-pointer"
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-cyan-500/20 to-teal-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MapPin className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">Office</p>
                      <p className="font-medium text-lg">San Francisco, CA</p>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Your Email</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Your Message</label>
                    <textarea
                      placeholder="Tell us about your project..."
                      rows="5"
                      className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all resize-none"
                    />
                  </div>

                  <motion.button 
                    className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-lg group relative overflow-hidden"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      Send Message
                      <Mail className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500">
              © 2024 SEOopti. All rights reserved. | 
              <Link to="/privacy" className="text-gray-400 hover:text-cyan-400 ml-2 transition-colors">Privacy</Link>
              <span className="text-gray-600 mx-2">•</span>
              <Link to="/terms" className="text-gray-400 hover:text-cyan-400 transition-colors">Terms</Link>
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;