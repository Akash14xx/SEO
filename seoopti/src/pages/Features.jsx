import { motion } from 'framer-motion';
import { 
  Zap, 
  Target, 
  FileText, 
  Code, 
  Users, 
  LineChart,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Shield,
  Globe,
  BarChart,
  Search,
  TrendingUp,
  Settings,
  Lock,
  Cloud,
  Smartphone
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Features = () => {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI SEO Audit Engine",
      description: "Deep crawl your entire website and identify every SEO issue with AI precision. Get actionable insights and prioritize fixes based on impact.",
      benefits: ["100+ SEO factors analyzed", "Priority-based recommendations", "Automated fix suggestions"],
      color: "cyan"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Keyword Intelligence",
      description: "Smart keyword suggestions with volume, difficulty, and opportunity scores. Discover untapped keywords your competitors are missing.",
      benefits: ["Real-time keyword data", "Difficulty scoring", "Opportunity analysis"],
      color: "purple"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "AI Content Optimizer",
      description: "Real-time content optimization suggestions for better rankings. Improve readability, keyword density, and overall content quality.",
      benefits: ["Content scoring", "Readability analysis", "Keyword optimization"],
      color: "green"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Technical SEO Scanner",
      description: "Comprehensive technical audit with actionable fixes. Identify and resolve issues affecting your site's crawlability and indexation.",
      benefits: ["Site speed analysis", "Mobile optimization", "Schema validation"],
      color: "yellow"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Competitor Analyzer",
      description: "Track and analyze competitor strategies automatically. Understand what's working for them and adapt your strategy accordingly.",
      benefits: ["Competitor tracking", "Gap analysis", "Strategy insights"],
      color: "red"
    },
    {
      icon: <LineChart className="w-8 h-8" />,
      title: "SEO Growth Forecasting",
      description: "AI-powered predictions for your SEO growth trajectory. Plan your strategy with confidence using data-driven forecasts.",
      benefits: ["Traffic predictions", "ROI forecasting", "Trend analysis"],
      color: "blue"
    }
  ];

  const additionalFeatures = [
    {
      icon: <Globe className="w-5 h-5" />,
      title: "International SEO",
      description: "Optimize for global audiences with hreflang tags and country-specific targeting"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Security Monitoring",
      description: "Monitor security issues that could impact your SEO performance"
    },
    {
      icon: <BarChart className="w-5 h-5" />,
      title: "Custom Reports",
      description: "Generate branded, white-label reports for clients and stakeholders"
    },
    {
      icon: <Search className="w-5 h-5" />,
      title: "Local SEO",
      description: "Optimize for local search with Google My Business integration"
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Rank Tracking",
      description: "Track your rankings across 100+ search engines and locations"
    },
    {
      icon: <Settings className="w-5 h-5" />,
      title: "API Access",
      description: "Integrate SEO data into your own applications with our REST API"
    },
    {
      icon: <Lock className="w-5 h-5" />,
      title: "Enterprise Security",
      description: "Bank-level security with SSO and advanced access controls"
    },
    {
      icon: <Cloud className="w-5 h-5" />,
      title: "Cloud Platform",
      description: "Scalable infrastructure with 99.9% uptime guarantee"
    },
    {
      icon: <Smartphone className="w-5 h-5" />,
      title: "Mobile App",
      description: "Monitor your SEO performance on the go with our mobile app"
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
          >
            <h1 className="text-5xl font-bold mb-6">
              <span className="gradient-text">Powerful Features</span>
              <br />
              <span className="text-white">for Modern SEO</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to dominate search rankings with AI-powered tools and automation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex-1">
                  <div className={`w-16 h-16 rounded-2xl bg-${feature.color}-400/20 flex items-center justify-center mb-6`}>
                    <div className={`text-${feature.color}-400`}>{feature.icon}</div>
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{feature.title}</h2>
                  <p className="text-lg text-gray-400 mb-6">{feature.description}</p>
                  <ul className="space-y-3 mb-8">
                    {feature.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center text-gray-300">
                        <CheckCircle className="w-5 h-5 text-cyan-400 mr-3" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-medium group"
                  >
                    Learn more
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                <div className="flex-1">
                  <div className="glass-card p-8 h-64 flex items-center justify-center">
                    <div className="text-6xl opacity-20">{feature.icon}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 bg-dark-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">And So Much More</h2>
            <p className="text-xl text-gray-400">Additional features to supercharge your SEO</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="glass-card p-6 hover:neon-glow transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-400/30 transition-colors">
                    <div className="text-cyan-400">{feature.icon}</div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="glass-card p-12"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Sparkles className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your SEO?</h2>
            <p className="text-xl text-gray-400 mb-8">
              Get started with all features today. No credit card required.
            </p>
            <Link
              to="/signup"
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-lg"
            >
              Start Your Free Trial
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Features;