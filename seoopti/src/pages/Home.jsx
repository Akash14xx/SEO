// import { motion, useInView } from 'framer-motion';
// import { useRef, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   ArrowRight, 
//   Search, 
//   Zap, 
//   TrendingUp, 
//   Target, 
//   FileText, 
//   Code, 
//   Users, 
//   LineChart,
//   CheckCircle,
//   Star,
//   ChevronRight
// } from 'lucide-react';

// const Home = () => {
//   const [url, setUrl] = useState('');
//   const heroRef = useRef(null);
//   const isHeroInView = useInView(heroRef);

//   const fadeInUp = {
//     initial: { opacity: 0, y: 20 },
//     animate: { opacity: 1, y: 0 },
//     transition: { duration: 0.6 }
//   };

//   const features = [
//     {
//       icon: <Zap className="w-6 h-6" />,
//       title: "AI SEO Audit Engine",
//       description: "Deep crawls your site and identifies every SEO issue with AI precision"
//     },
//     {
//       icon: <Target className="w-6 h-6" />,
//       title: "Keyword Intelligence",
//       description: "Smart keyword suggestions with volume, difficulty, and opportunity scores"
//     },
//     {
//       icon: <FileText className="w-6 h-6" />,
//       title: "AI Content Optimizer",
//       description: "Real-time content optimization suggestions for better rankings"
//     },
//     {
//       icon: <Code className="w-6 h-6" />,
//       title: "Technical SEO Scanner",
//       description: "Comprehensive technical audit with actionable fixes"
//     },
//     {
//       icon: <Users className="w-6 h-6" />,
//       title: "Competitor Analyzer",
//       description: "Track and analyze competitor strategies automatically"
//     },
//     {
//       icon: <LineChart className="w-6 h-6" />,
//       title: "Growth Forecasting",
//       description: "AI-powered predictions for your SEO growth trajectory"
//     }
//   ];

//   const steps = [
//     {
//       number: "01",
//       title: "Enter Website URL",
//       description: "Simply paste your website URL to start the AI analysis"
//     },
//     {
//       number: "02",
//       title: "AI Audits & Detects Issues",
//       description: "Our AI scans 100+ SEO factors in seconds"
//     },
//     {
//       number: "03",
//       title: "Auto Optimize & Improve",
//       description: "Get instant fixes and watch your ranking soar"
//     }
//   ];

//   const testimonials = [
//     {
//       name: "Sarah Johnson",
//       role: "Marketing Director",
//       company: "TechCorp",
//       content: "SEOopti transformed our SEO strategy. We've seen a 200% increase in organic traffic in just 3 months.",
//       rating: 5
//     },
//     {
//       name: "Michael Chen",
//       role: "SEO Manager",
//       company: "GrowthLabs",
//       content: "The AI-powered insights are incredible. It's like having an SEO expert on staff 24/7.",
//       rating: 5
//     },
//     {
//       name: "Emily Rodriguez",
//       role: "Founder",
//       company: "StartUpX",
//       content: "Finally, an SEO tool that actually understands modern search algorithms. Game changer!",
//       rating: 5
//     }
//   ];

//   return (
//     <div className="pt-16">
//       {/* Hero Section */}
//       <section ref={heroRef} className="relative min-h-screen flex items-center justify-center particle-bg overflow-hidden">
//         {/* Animated Particles */}
//         <div className="absolute inset-0">
//           {[...Array(20)].map((_, i) => (
//             <motion.div
//               key={i}
//               className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
//               animate={{
//                 x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
//                 y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
//               }}
//               transition={{
//                 duration: 10 + Math.random() * 20,
//                 repeat: Infinity,
//                 ease: "linear"
//               }}
//             />
//           ))}
//         </div>

//         {/* Gradient Orbs */}
//         <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />
//         <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse-slow" />

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//           >
//             <h1 className="text-5xl md:text-7xl font-bold mb-6">
//               <span className="gradient-text">AI That Boosts</span>
//               <br />
//               <span className="text-white">Your Website Ranking Automatically</span>
//             </h1>
//             <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
//               Detect SEO issues & optimize instantly using advanced AI technology. 
//               Get ahead of competitors with intelligent automation.
//             </p>

//             {/* URL Input */}
//             <motion.div 
//               className="max-w-2xl mx-auto"
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
//               transition={{ delay: 0.3, duration: 0.5 }}
//             >
//               <div className="flex flex-col sm:flex-row gap-4 p-2 glass-card">
//                 <div className="flex-1 relative">
//                   <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                   <input
//                     type="url"
//                     placeholder="Enter your website URL"
//                     value={url}
//                     onChange={(e) => setUrl(e.target.value)}
//                     className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition-colors"
//                   />
//                 </div>
//                 <Link
//                   to="/dashboard"
//                   className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
//                 >
//                   Analyze Website
//                   <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                 </Link>
//               </div>
//             </motion.div>

//             {/* Trusted By */}
//             <motion.div 
//               className="mt-16"
//               initial={{ opacity: 0 }}
//               animate={isHeroInView ? { opacity: 1 } : {}}
//               transition={{ delay: 0.6 }}
//             >
//               <p className="text-sm text-gray-500 mb-4">TRUSTED BY INNOVATIVE COMPANIES</p>
//               <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
//                 {['TechCorp', 'InnovateLabs', 'GrowthHub', 'FutureSoft', 'DataFlow'].map((company) => (
//                   <span key={company} className="text-lg font-semibold text-gray-400">{company}</span>
//                 ))}
//               </div>
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* How It Works */}
//       <section className="py-20 bg-dark-400">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="text-center mb-16"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-4xl font-bold mb-4">How It Works</h2>
//             <p className="text-xl text-gray-400">Three simple steps to SEO success</p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {steps.map((step, index) => (
//               <motion.div
//                 key={index}
//                 className="glass-card p-8 relative group hover:neon-glow transition-all"
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.2 }}
//               >
//                 <div className="text-6xl font-bold text-cyan-400/20 mb-4">{step.number}</div>
//                 <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
//                 <p className="text-gray-400">{step.description}</p>
//                 <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/0 to-teal-500/0 group-hover:via-cyan-500/10 transition-all duration-500 rounded-2xl" />
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Features Preview */}
//       <section className="py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="text-center mb-16"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
//             <p className="text-xl text-gray-400">Everything you need to dominate search rankings</p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {features.map((feature, index) => (
//               <motion.div
//                 key={index}
//                 className="glass-card p-6 hover:neon-glow transition-all group cursor-pointer"
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ scale: 1.05 }}
//               >
//                 <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-4 group-hover:from-cyan-500/30 group-hover:to-teal-500/30 transition-all">
//                   <div className="text-cyan-400">
//                     {feature.icon}
//                   </div>
//                 </div>
//                 <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
//                 <p className="text-gray-400 text-sm">{feature.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Live SEO Score Demo */}
//       <section className="py-20 bg-dark-400">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="glass-card p-8 md:p-12"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//           >
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//               <div>
//                 <h2 className="text-3xl font-bold mb-4">Live SEO Score Demo</h2>
//                 <p className="text-gray-400 mb-6">
//                   Watch how our AI analyzes your site in real-time and provides actionable insights to improve your ranking.
//                 </p>
//                 <div className="space-y-4">
//                   {['Meta Tags', 'Content Quality', 'Backlinks', 'Technical SEO'].map((item, index) => (
//                     <div key={index} className="flex items-center justify-between">
//                       <span className="text-gray-300">{item}</span>
//                       <div className="w-48 h-2 bg-white/10 rounded-full overflow-hidden">
//                         <motion.div 
//                           className="h-full bg-gradient-to-r from-cyan-400 to-teal-400"
//                           initial={{ width: 0 }}
//                           whileInView={{ width: `${85 - index * 5}%` }}
//                           viewport={{ once: true }}
//                           transition={{ delay: index * 0.2, duration: 1 }}
//                         />
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               <div className="relative">
//                 <div className="w-48 h-48 mx-auto relative">
//                   <svg className="w-full h-full transform -rotate-90">
//                     <circle
//                       cx="96"
//                       cy="96"
//                       r="88"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="12"
//                       className="text-white/10"
//                     />
//                     <motion.circle
//                       cx="96"
//                       cy="96"
//                       r="88"
//                       fill="none"
//                       stroke="url(#gradient)"
//                       strokeWidth="12"
//                       strokeLinecap="round"
//                       initial={{ strokeDasharray: 553, strokeDashoffset: 553 }}
//                       whileInView={{ strokeDashoffset: 110.6 }}
//                       viewport={{ once: true }}
//                       transition={{ duration: 1.5 }}
//                     />
//                   </svg>
//                   <defs>
//                     <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                       <stop offset="0%" stopColor="#00ffff" />
//                       <stop offset="100%" stopColor="#00cc99" />
//                     </linearGradient>
//                   </defs>
//                   <div className="absolute inset-0 flex items-center justify-center">
//                     <div>
//                       <div className="text-4xl font-bold gradient-text">85</div>
//                       <div className="text-sm text-gray-400">SEO Score</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="text-center mb-16"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-4xl font-bold mb-4">Trusted by SEO Professionals</h2>
//             <p className="text-xl text-gray-400">Join thousands of satisfied customers</p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {testimonials.map((testimonial, index) => (
//               <motion.div
//                 key={index}
//                 className="glass-card p-6"
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//               >
//                 <div className="flex mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
//                   ))}
//                 </div>
//                 <p className="text-gray-300 mb-6">{testimonial.content}</p>
//                 <div>
//                   <p className="font-semibold">{testimonial.name}</p>
//                   <p className="text-sm text-gray-400">{testimonial.role} at {testimonial.company}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FAQ Section */}
//       <section className="py-20 bg-dark-400">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="text-center mb-16"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
//             <p className="text-xl text-gray-400">Everything you need to know about SEOopti</p>
//           </motion.div>

//           <div className="space-y-4">
//             {[
//               {
//                 q: "How does the AI SEO audit work?",
//                 a: "Our AI crawls your website and analyzes 100+ SEO factors including meta tags, content quality, technical issues, and backlinks to provide comprehensive recommendations."
//               },
//               {
//                 q: "Can I try SEOopti for free?",
//                 a: "Yes! We offer a 14-day free trial with full access to all features. No credit card required."
//               },
//               {
//                 q: "How often should I run SEO audits?",
//                 a: "We recommend running audits weekly to catch issues early and track improvements. Our platform can automate this for you."
//               },
//               {
//                 q: "Do you integrate with other tools?",
//                 a: "Yes, SEOopti integrates with Google Analytics, Search Console, and major CMS platforms like WordPress and Shopify."
//               }
//             ].map((faq, index) => (
//               <motion.div
//                 key={index}
//                 className="glass-card p-6"
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//               >
//                 <h3 className="text-lg font-semibold mb-2 flex items-center">
//                   <CheckCircle className="w-5 h-5 text-cyan-400 mr-2" />
//                   {faq.q}
//                 </h3>
//                 <p className="text-gray-400 ml-7">{faq.a}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             className="glass-card p-12"
//             initial={{ opacity: 0, scale: 0.95 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-4xl font-bold mb-4">Ready to Boost Your Rankings?</h2>
//             <p className="text-xl text-gray-400 mb-8">
//               Join thousands of businesses using AI to dominate search results
//             </p>
//             <Link
//               to="/signup"
//               className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-lg"
//             >
//               Start Your Free Trial
//               <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//             </Link>
//             <p className="text-sm text-gray-500 mt-4">No credit card required • 14-day free trial</p>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;
















// import { motion, useInView } from 'framer-motion';
// import { useRef, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   ArrowRight, 
//   Search, 
//   Zap, 
//   TrendingUp, 
//   Target, 
//   FileText, 
//   Code, 
//   Users, 
//   LineChart,
//   CheckCircle,
//   Star,
//   ChevronRight,
//   Sparkles,
//   Shield,
//   BarChart,
//   Globe,
//   Rocket,
//   Award,
//   Brain,
//   Cpu,
//   Network
// } from 'lucide-react';
// import useParallaxParticles from '../hooks/useParallaxParticles';

// const Home = () => {
//   const [url, setUrl] = useState('');
//   const heroRef = useRef(null);
//   const isHeroInView = useInView(heroRef);
  
//   // Initialize particles
//   useParallaxParticles();

//   const fadeInUp = {
//     initial: { opacity: 0, y: 30 },
//     whileInView: { opacity: 1, y: 0 },
//     viewport: { once: true },
//     transition: { duration: 0.6 }
//   };

//   const features = [
//     {
//       icon: <Brain className="w-7 h-7" />,
//       title: "AI SEO Audit Engine",
//       description: "Deep crawls your site and identifies every SEO issue with AI precision",
//       stats: "98% accuracy",
//       color: "from-cyan-500 to-blue-500"
//     },
//     {
//       icon: <Target className="w-7 h-7" />,
//       title: "Keyword Intelligence",
//       description: "Smart keyword suggestions with volume, difficulty, and opportunity scores",
//       stats: "10M+ keywords",
//       color: "from-purple-500 to-pink-500"
//     },
//     {
//       icon: <FileText className="w-7 h-7" />,
//       title: "AI Content Optimizer",
//       description: "Real-time content optimization suggestions for better rankings",
//       stats: "2x faster",
//       color: "from-green-500 to-emerald-500"
//     },
//     {
//       icon: <Code className="w-7 h-7" />,
//       title: "Technical SEO Scanner",
//       description: "Comprehensive technical audit with actionable fixes",
//       stats: "100+ checks",
//       color: "from-yellow-500 to-orange-500"
//     },
//     {
//       icon: <Users className="w-7 h-7" />,
//       title: "Competitor Analyzer",
//       description: "Track and analyze competitor strategies automatically",
//       stats: "Real-time",
//       color: "from-red-500 to-rose-500"
//     },
//     {
//       icon: <LineChart className="w-7 h-7" />,
//       title: "Growth Forecasting",
//       description: "AI-powered predictions for your SEO growth trajectory",
//       stats: "95% accurate",
//       color: "from-indigo-500 to-purple-500"
//     }
//   ];

//   const steps = [
//     {
//       number: "01",
//       title: "Enter Website URL",
//       description: "Simply paste your website URL to start the AI analysis",
//       icon: <Search className="w-8 h-8" />
//     },
//     {
//       number: "02",
//       title: "AI Audits & Detects Issues",
//       description: "Our AI scans 100+ SEO factors in seconds",
//       icon: <Cpu className="w-8 h-8" />
//     },
//     {
//       number: "03",
//       title: "Auto Optimize & Improve",
//       description: "Get instant fixes and watch your ranking soar",
//       icon: <Rocket className="w-8 h-8" />
//     }
//   ];

//   const testimonials = [
//     {
//       name: "Sarah Johnson",
//       role: "Marketing Director",
//       company: "TechCorp",
//       content: "SEOopti transformed our SEO strategy. We've seen a 200% increase in organic traffic in just 3 months.",
//       rating: 5,
//       image: "SJ",
//       growth: "+200%"
//     },
//     {
//       name: "Michael Chen",
//       role: "SEO Manager",
//       company: "GrowthLabs",
//       content: "The AI-powered insights are incredible. It's like having an SEO expert on staff 24/7.",
//       rating: 5,
//       image: "MC",
//       growth: "+156%"
//     },
//     {
//       name: "Emily Rodriguez",
//       role: "Founder",
//       company: "StartUpX",
//       content: "Finally, an SEO tool that actually understands modern search algorithms. Game changer!",
//       rating: 5,
//       image: "ER",
//       growth: "+312%"
//     }
//   ];

//   const stats = [
//     { label: "Websites Audited", value: "50K+", icon: <Globe className="w-5 h-5" /> },
//     { label: "Issues Fixed", value: "2.5M+", icon: <CheckCircle className="w-5 h-5" /> },
//     { label: "Avg. Ranking Improvement", value: "187%", icon: <TrendingUp className="w-5 h-5" /> },
//     { label: "Customer Satisfaction", value: "98%", icon: <Award className="w-5 h-5" /> }
//   ];

//   return (
//     <div className="relative min-h-screen">
//       {/* Hero Section */}
//       <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
//         {/* Floating Elements */}
//         <div className="absolute inset-0">
//           <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />
//           <div className="absolute bottom-20 right-10 w-[30rem] h-[30rem] bg-teal-500/10 rounded-full blur-3xl animate-pulse-slow" />
//           <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-blue-500/5 rounded-full blur-3xl" />
//         </div>

//         {/* Grid Overlay */}
//         <div className="absolute inset-0" style={{
//           backgroundImage: `linear-gradient(rgba(0, 255, 255, 0.05) 1px, transparent 1px),
//                             linear-gradient(90deg, rgba(0, 255, 255, 0.05) 1px, transparent 1px)`,
//           backgroundSize: '50px 50px'
//         }} />

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.8 }}
//           >
//             {/* Badge */}
//             <motion.div 
//               className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-cyan-400/30 mb-8"
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.2 }}
//             >
//               <Sparkles className="w-4 h-4 text-cyan-400" />
//               <span className="text-sm font-medium">Powered by Advanced AI</span>
//             </motion.div>

//             <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
//               <span className="gradient-text">AI That Boosts</span>
//               <br />
//               <span className="text-white relative">
//                 Your Website Ranking
//                 <motion.span 
//                   className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-teal-400"
//                   initial={{ width: 0 }}
//                   animate={{ width: '100%' }}
//                   transition={{ delay: 1, duration: 0.8 }}
//                 />
//               </span>
//             </h1>
            
//             <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
//               Detect SEO issues & optimize instantly using advanced AI technology. 
//               Get ahead of competitors with intelligent automation.
//             </p>

//             {/* URL Input */}
//             <motion.div 
//               className="max-w-3xl mx-auto"
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
//               transition={{ delay: 0.4, duration: 0.5 }}
//             >
//               <div className="flex flex-col sm:flex-row gap-4 p-2 glass-card group hover:neon-glow transition-all">
//                 <div className="flex-1 relative">
//                   <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
//                   <input
//                     type="url"
//                     placeholder="Enter your website URL"
//                     value={url}
//                     onChange={(e) => setUrl(e.target.value)}
//                     className="w-full pl-12 pr-4 py-5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition-all text-lg"
//                   />
//                 </div>
//                 <Link
//                   to="/dashboard"
//                   className="group inline-flex items-center justify-center px-8 py-5 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-lg"
//                 >
//                   Analyze Website
//                   <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                 </Link>
//               </div>
//               <p className="text-sm text-gray-500 mt-4">No credit card required • Free SEO audit</p>
//             </motion.div>

//             {/* Stats */}
//             <motion.div 
//               className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.6 }}
//             >
//               {stats.map((stat, index) => (
//                 <motion.div
//                   key={index}
//                   className="text-center"
//                   whileHover={{ y: -5 }}
//                 >
//                   <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
//                   <div className="text-sm text-gray-400 flex items-center justify-center">
//                     {stat.icon}
//                     <span className="ml-2">{stat.label}</span>
//                   </div>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.div>
//         </div>

//         {/* Scroll Indicator */}
//         <motion.div 
//           className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
//           animate={{ y: [0, 10, 0] }}
//           transition={{ repeat: Infinity, duration: 2 }}
//         >
//           <div className="w-6 h-10 rounded-full border-2 border-cyan-400/30 flex justify-center">
//             <div className="w-1 h-2 bg-cyan-400 rounded-full mt-2" />
//           </div>
//         </motion.div>
//       </section>

//       {/* Trusted By */}
//       <section className="py-16 relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="text-center"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//           >
//             <p className="text-sm uppercase tracking-wider text-gray-500 mb-8">TRUSTED BY INNOVATIVE COMPANIES</p>
//             <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
//               {['TechCorp', 'InnovateLabs', 'GrowthHub', 'FutureSoft', 'DataFlow', 'AI Solutions'].map((company, index) => (
//                 <motion.span 
//                   key={company} 
//                   className="text-lg font-semibold text-gray-400"
//                   whileHover={{ scale: 1.1, opacity: 1 }}
//                 >
//                   {company}
//                 </motion.span>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* How It Works */}
//       <section className="py-24 relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="text-center mb-16"
//             {...fadeInUp}
//           >
//             <h2 className="text-5xl md:text-6xl font-bold mb-4">
//               <span className="gradient-text">How It Works</span>
//             </h2>
//             <p className="text-xl text-gray-400 max-w-2xl mx-auto">
//               Three simple steps to SEO success with our AI-powered platform
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {steps.map((step, index) => (
//               <motion.div
//                 key={index}
//                 className="glass-card p-8 relative group hover:neon-glow transition-all"
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.2, duration: 0.6 }}
//                 whileHover={{ scale: 1.02 }}
//               >
//                 <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-cyan-500/20 to-teal-500/20 rounded-full blur-2xl group-hover:blur-3xl transition-all" />
                
//                 <div className="relative">
//                   <div className="text-7xl font-bold text-cyan-400/20 mb-4">{step.number}</div>
//                   <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
//                     <div className="text-cyan-400">{step.icon}</div>
//                   </div>
//                   <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
//                   <p className="text-gray-400 leading-relaxed">{step.description}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Features Preview */}
//       <section className="py-24 relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="text-center mb-16"
//             {...fadeInUp}
//           >
//             <h2 className="text-5xl md:text-6xl font-bold mb-4">
//               <span className="gradient-text">Powerful Features</span>
//             </h2>
//             <p className="text-xl text-gray-400 max-w-2xl mx-auto">
//               Everything you need to dominate search rankings with cutting-edge AI
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {features.map((feature, index) => (
//               <motion.div
//                 key={index}
//                 className="glass-card p-8 hover:neon-glow transition-all group cursor-pointer relative overflow-hidden"
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1, duration: 0.5 }}
//                 whileHover={{ y: -5 }}
//               >
//                 <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                
//                 <div className="relative">
//                   <div className="flex items-start justify-between mb-6">
//                     <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${feature.color} bg-opacity-20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
//                       <div className="text-white">{feature.icon}</div>
//                     </div>
//                     <span className="text-sm px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400">
//                       {feature.stats}
//                     </span>
//                   </div>
                  
//                   <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
//                   <p className="text-gray-400 mb-4 leading-relaxed">{feature.description}</p>
                  
//                   <div className="flex items-center text-cyan-400 text-sm font-medium group-hover:translate-x-2 transition-transform">
//                     Learn more <ArrowRight className="ml-1 w-4 h-4" />
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Live SEO Score Demo */}
//       <section className="py-24 relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="glass-card p-8 md:p-12 relative overflow-hidden"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//           >
//             {/* Background Pattern */}
//             <div className="absolute inset-0 opacity-10">
//               <div className="absolute inset-0" style={{
//                 backgroundImage: `radial-gradient(circle at 2px 2px, cyan 1px, transparent 1px)`,
//                 backgroundSize: '40px 40px'
//               }} />
//             </div>

//             <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//               <div>
//                 <motion.div
//                   initial={{ opacity: 0, x: -20 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true }}
//                 >
//                   <h2 className="text-4xl md:text-5xl font-bold mb-6">
//                     <span className="gradient-text">Live SEO Score</span>
//                     <br />
//                     <span className="text-white">Demo</span>
//                   </h2>
//                   <p className="text-lg text-gray-400 mb-8 leading-relaxed">
//                     Watch how our AI analyzes your site in real-time and provides actionable insights to improve your ranking.
//                   </p>
//                 </motion.div>

//                 <div className="space-y-5">
//                   {['Meta Tags', 'Content Quality', 'Backlinks', 'Technical SEO'].map((item, index) => (
//                     <motion.div 
//                       key={index} 
//                       className="space-y-2"
//                       initial={{ opacity: 0, x: -20 }}
//                       whileInView={{ opacity: 1, x: 0 }}
//                       viewport={{ once: true }}
//                       transition={{ delay: index * 0.1 }}
//                     >
//                       <div className="flex items-center justify-between">
//                         <span className="text-gray-300 font-medium">{item}</span>
//                         <span className="text-cyan-400">{85 - index * 5}%</span>
//                       </div>
//                       <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
//                         <motion.div 
//                           className="h-full bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full relative"
//                           initial={{ width: 0 }}
//                           whileInView={{ width: `${85 - index * 5}%` }}
//                           viewport={{ once: true }}
//                           transition={{ delay: 0.3 + index * 0.1, duration: 1 }}
//                         >
//                           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-scan" />
//                         </motion.div>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               </div>

//               <div className="relative">
//                 <motion.div 
//                   className="relative w-72 h-72 mx-auto"
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   whileInView={{ opacity: 1, scale: 1 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: 0.3, duration: 0.8 }}
//                 >
//                   {/* Outer Glow */}
//                   <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 to-teal-500/20 blur-3xl" />
                  
//                   {/* Score Circle */}
//                   <svg className="w-full h-full transform -rotate-90 relative z-10" viewBox="0 0 100 100">
//                     {/* Background Circle */}
//                     <circle
//                       cx="50"
//                       cy="50"
//                       r="45"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="4"
//                       className="text-white/10"
//                     />
                    
//                     {/* Progress Circle */}
//                     <motion.circle
//                       cx="50"
//                       cy="50"
//                       r="45"
//                       fill="none"
//                       stroke="url(#gradient)"
//                       strokeWidth="4"
//                       strokeLinecap="round"
//                       strokeDasharray="283"
//                       initial={{ strokeDashoffset: 283 }}
//                       whileInView={{ strokeDashoffset: 56.6 }}
//                       viewport={{ once: true }}
//                       transition={{ duration: 1.5, delay: 0.5 }}
//                     />
                    
//                     <defs>
//                       <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
//                         <stop offset="0%" stopColor="#00ffff" />
//                         <stop offset="100%" stopColor="#00cc99" />
//                       </linearGradient>
//                     </defs>
//                   </svg>

//                   {/* Center Content */}
//                   <div className="absolute inset-0 flex items-center justify-center">
//                     <div className="text-center">
//                       <motion.div 
//                         className="text-6xl font-bold gradient-text mb-2"
//                         initial={{ opacity: 0, scale: 0.5 }}
//                         whileInView={{ opacity: 1, scale: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.8, duration: 0.5 }}
//                       >
//                         85
//                       </motion.div>
//                       <div className="text-sm text-gray-400">Overall SEO Score</div>
                      
//                       {/* Animated Dots */}
//                       <div className="flex justify-center space-x-1 mt-4">
//                         {[...Array(3)].map((_, i) => (
//                           <motion.div
//                             key={i}
//                             className="w-1 h-1 bg-cyan-400 rounded-full"
//                             animate={{ scale: [1, 1.5, 1] }}
//                             transition={{ repeat: Infinity, delay: i * 0.2 }}
//                           />
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="py-24 relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="text-center mb-16"
//             {...fadeInUp}
//           >
//             <h2 className="text-5xl md:text-6xl font-bold mb-4">
//               <span className="gradient-text">Trusted by Professionals</span>
//             </h2>
//             <p className="text-xl text-gray-400 max-w-2xl mx-auto">
//               Join thousands of satisfied customers who've transformed their SEO
//             </p>
//           </motion.div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {testimonials.map((testimonial, index) => (
//               <motion.div
//                 key={index}
//                 className="glass-card p-8 relative group hover:neon-glow transition-all"
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ y: -5 }}
//               >
//                 {/* Growth Badge */}
//                 <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-400/20 border border-green-400/30">
//                   <span className="text-xs text-green-400 font-medium">{testimonial.growth}</span>
//                 </div>

//                 <div className="flex items-center space-x-4 mb-6">
//                   <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 flex items-center justify-center">
//                     <span className="text-2xl font-bold text-white">{testimonial.image}</span>
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-lg">{testimonial.name}</h3>
//                     <p className="text-sm text-gray-400">{testimonial.role}</p>
//                     <p className="text-sm text-cyan-400">{testimonial.company}</p>
//                   </div>
//                 </div>

//                 <div className="flex mb-4">
//                   {[...Array(testimonial.rating)].map((_, i) => (
//                     <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
//                   ))}
//                 </div>

//                 <p className="text-gray-300 leading-relaxed">"{testimonial.content}"</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FAQ Section */}
//       <section className="py-24 relative">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div 
//             className="text-center mb-16"
//             {...fadeInUp}
//           >
//             <h2 className="text-5xl md:text-6xl font-bold mb-4">
//               <span className="gradient-text">Frequently Asked</span>
//               <br />
//               <span className="text-white">Questions</span>
//             </h2>
//             <p className="text-xl text-gray-400">Everything you need to know about SEOopti</p>
//           </motion.div>

//           <div className="space-y-4">
//             {[
//               {
//                 q: "How does the AI SEO audit work?",
//                 a: "Our AI crawls your website and analyzes 100+ SEO factors including meta tags, content quality, technical issues, and backlinks to provide comprehensive recommendations."
//               },
//               {
//                 q: "Can I try SEOopti for free?",
//                 a: "Yes! We offer a 14-day free trial with full access to all features. No credit card required."
//               },
//               {
//                 q: "How often should I run SEO audits?",
//                 a: "We recommend running audits weekly to catch issues early and track improvements. Our platform can automate this for you."
//               },
//               {
//                 q: "Do you integrate with other tools?",
//                 a: "Yes, SEOopti integrates with Google Analytics, Search Console, and major CMS platforms like WordPress and Shopify."
//               }
//             ].map((faq, index) => (
//               <motion.div
//                 key={index}
//                 className="glass-card p-6 group hover:neon-glow transition-all cursor-pointer"
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//                 whileHover={{ scale: 1.02 }}
//               >
//                 <div className="flex items-start">
//                   <CheckCircle className="w-6 h-6 text-cyan-400 mr-4 flex-shrink-0 mt-1" />
//                   <div>
//                     <h3 className="text-lg font-semibold mb-2 group-hover:text-cyan-400 transition-colors">
//                       {faq.q}
//                     </h3>
//                     <p className="text-gray-400">{faq.a}</p>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-24 relative">
//         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             className="glass-card p-12 md:p-16 relative overflow-hidden"
//             initial={{ opacity: 0, scale: 0.95 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//           >
//             {/* Background Elements */}
//             <div className="absolute inset-0 opacity-10">
//               <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-400 rounded-full blur-3xl" />
//               <div className="absolute bottom-0 right-0 w-32 h-32 bg-teal-400 rounded-full blur-3xl" />
//             </div>

//             <div className="relative">
//               <Sparkles className="w-16 h-16 text-cyan-400 mx-auto mb-8" />
              
//               <h2 className="text-4xl md:text-5xl font-bold mb-6">
//                 <span className="gradient-text">Ready to Boost</span>
//                 <br />
//                 <span className="text-white">Your Rankings?</span>
//               </h2>
              
//               <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
//                 Join thousands of businesses using AI to dominate search results and drive organic traffic
//               </p>
              
//               <div className="flex flex-col sm:flex-row gap-4 justify-center">
//                 <Link
//                   to="/signup"
//                   className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-lg"
//                 >
//                   Start Your Free Trial
//                   <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                 </Link>
                
//                 <Link
//                   to="/features"
//                   className="group inline-flex items-center justify-center px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-all text-lg"
//                 >
//                   View Features
//                 </Link>
//               </div>
              
//               <p className="text-sm text-gray-500 mt-6">
//                 No credit card required • 14-day free trial • Cancel anytime
//               </p>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;







import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Search, 
  Zap, 
  TrendingUp, 
  Target, 
  FileText, 
  Code, 
  Users, 
  LineChart,
  CheckCircle,
  Star,
  ChevronRight,
  Sparkles,
  Award,
  Brain,
  Cpu,
  Network
} from 'lucide-react';
import useParallaxParticles from '../hooks/useParallaxParticles';

const Home = () => {
  const [url, setUrl] = useState('');
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef);
  
  // Initialize particles
  useParallaxParticles();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  const features = [
    {
      icon: <Brain className="w-5 h-5" />,
      title: "AI SEO Audit Engine",
      description: "Deep crawls your site and identifies every SEO issue",
      stats: "98% accuracy",
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Keyword Intelligence",
      description: "Smart keyword suggestions with opportunity scores",
      stats: "10M+ keywords",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: "AI Content Optimizer",
      description: "Real-time content optimization suggestions",
      stats: "2x faster",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: "Technical SEO Scanner",
      description: "Comprehensive technical audit with fixes",
      stats: "100+ checks",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Competitor Analyzer",
      description: "Track competitor strategies automatically",
      stats: "Real-time",
      color: "from-red-500 to-rose-500"
    },
    {
      icon: <LineChart className="w-5 h-5" />,
      title: "Growth Forecasting",
      description: "AI predictions for your SEO growth",
      stats: "95% accurate",
      color: "from-indigo-500 to-purple-500"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Enter Website URL",
      description: "Paste your website URL to start AI analysis",
      icon: <Search className="w-5 h-5" />
    },
    {
      number: "02",
      title: "AI Audits Issues",
      description: "Scans 100+ SEO factors in seconds",
      icon: <Cpu className="w-5 h-5" />
    },
    {
      number: "03",
      title: "Auto Optimize",
      description: "Get instant fixes and improve ranking",
      icon: <Zap className="w-5 h-5" />
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechCorp",
      content: "200% increase in organic traffic in just 3 months.",
      rating: 5,
      image: "SJ"
    },
    {
      name: "Michael Chen",
      role: "SEO Manager",
      company: "GrowthLabs",
      content: "Like having an SEO expert on staff 24/7.",
      rating: 5,
      image: "MC"
    },
    {
      name: "Emily Rodriguez",
      role: "Founder",
      company: "StartUpX",
      content: "Finally understands modern search algorithms.",
      rating: 5,
      image: "ER"
    }
  ];

  const stats = [
    { label: "Websites Audited", value: "50K+", icon: <Network className="w-4 h-4" /> },
    { label: "Issues Fixed", value: "2.5M+", icon: <CheckCircle className="w-4 h-4" /> },
    { label: "Avg. Improvement", value: "187%", icon: <TrendingUp className="w-4 h-4" /> },
    { label: "Satisfaction", value: "98%", icon: <Award className="w-4 h-4" /> }
  ];

  // Split the headline for animation
  const headlineWords = ["AI", "That", "Boosts", "Your", "Website", "Ranking"];

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Floating Elements - Smaller and subtler */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse-slow" />
        </div>

        {/* Grid Overlay - More subtle */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(0, 255, 255, 0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0, 255, 255, 0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isHeroInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            {/* Badge - Smaller */}
            <motion.div 
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-cyan-400/30 mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span className="text-xs font-medium">Powered by Advanced AI</span>
            </motion.div>

            {/* Animated Headline */}
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
              <span className="block mb-2">
                {headlineWords.map((word, index) => (
                  <span
                    key={index}
                    className="animated-text gradient-text mx-1 inline-block"
                    style={{ animationDelay: `${index * 0.1 + 0.2}s` }}
                  >
                    {word}
                  </span>
                ))}
              </span>
              <span className="text-white text-3xl md:text-5xl block mt-2">
                Automatically
              </span>
            </h1>
            
            <p className="text-base md:text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Detect SEO issues & optimize instantly using advanced AI technology.
            </p>

            {/* URL Input - Smaller */}
            <motion.div 
              className="max-w-2xl mx-auto"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <div className="flex flex-col sm:flex-row gap-3 p-1.5 glass-card group hover:neon-glow transition-all">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-400 w-4 h-4" />
                  <input
                    type="url"
                    placeholder="Enter your website URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition-all text-sm"
                  />
                </div>
                <Link
                  to="/dashboard"
                  className="group inline-flex items-center justify-center px-5 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-sm"
                >
                  Analyze
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <p className="text-xs text-gray-500 mt-3">No credit card required • Free SEO audit</p>
            </motion.div>

            {/* Stats - Smaller */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  whileHover={{ y: -2 }}
                >
                  <div className="text-xl font-bold gradient-text mb-0.5">{stat.value}</div>
                  <div className="text-xs text-gray-400 flex items-center justify-center">
                    {stat.icon}
                    <span className="ml-1">{stat.label}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator - Smaller */}
        <motion.div 
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-4 h-7 rounded-full border border-cyan-400/30 flex justify-center">
            <div className="w-0.5 h-1.5 bg-cyan-400 rounded-full mt-1.5" />
          </div>
        </motion.div>
      </section>

      {/* How It Works - Smaller Cards */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-10"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="gradient-text">How It Works</span>
            </h2>
            <p className="text-sm text-gray-400">Three simple steps to SEO success</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="glass-card p-5 relative group hover:neon-glow transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative">
                  <div className="text-3xl font-bold text-cyan-400/20 mb-2">{step.number}</div>
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <div className="text-cyan-400">{step.icon}</div>
                  </div>
                  <h3 className="text-base font-semibold mb-1.5">{step.title}</h3>
                  <p className="text-xs text-gray-400">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features - Smaller Cards */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-10"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="gradient-text">Powerful Features</span>
            </h2>
            <p className="text-sm text-gray-400">Everything you need to dominate search rankings</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="glass-card p-5 hover:neon-glow transition-all group cursor-pointer relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ y: -3 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${feature.color} bg-opacity-20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <div className="text-white">{feature.icon}</div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-cyan-400">
                      {feature.stats}
                    </span>
                  </div>
                  
                  <h3 className="text-sm font-semibold mb-1.5">{feature.title}</h3>
                  <p className="text-xs text-gray-400 mb-2">{feature.description}</p>
                  
                  <div className="flex items-center text-cyan-400 text-[10px] font-medium group-hover:translate-x-1 transition-transform">
                    Learn more <ArrowRight className="ml-0.5 w-2.5 h-2.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live SEO Score - Smaller */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="glass-card p-6 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-2xl md:text-3xl font-bold mb-3">
                    <span className="gradient-text">Live SEO Score</span>
                  </h2>
                  <p className="text-sm text-gray-400 mb-5">
                    Real-time analysis of your site's SEO health
                  </p>
                </motion.div>

                <div className="space-y-3">
                  {['Meta Tags', 'Content Quality', 'Backlinks', 'Technical SEO'].map((item, index) => (
                    <motion.div 
                      key={index} 
                      className="space-y-1"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-300">{item}</span>
                        <span className="text-cyan-400">{85 - index * 5}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${85 - index * 5}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + index * 0.05, duration: 0.8 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <motion.div 
                  className="relative w-40 h-40 mx-auto"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  {/* Score Circle */}
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="text-white/10"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="283"
                      initial={{ strokeDashoffset: 283 }}
                      whileInView={{ strokeDashoffset: 56.6 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 }}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00ffff" />
                        <stop offset="100%" stopColor="#00cc99" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <motion.div 
                        className="text-2xl font-bold gradient-text"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                      >
                        85
                      </motion.div>
                      <div className="text-[10px] text-gray-400">SEO Score</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials - Smaller */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-10"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="gradient-text">Trusted by Professionals</span>
            </h2>
            <p className="text-sm text-gray-400">Join thousands of satisfied customers</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="glass-card p-5 relative group hover:neon-glow transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -3 }}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 flex items-center justify-center text-sm font-bold text-white">
                    {testimonial.image}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{testimonial.name}</h3>
                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex mb-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                  ))}
                </div>

                <p className="text-xs text-gray-300">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ - Smaller */}
      <section className="py-16 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-10"
            {...fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="gradient-text">FAQs</span>
            </h2>
            <p className="text-sm text-gray-400">Quick answers to common questions</p>
          </motion.div>

          <div className="space-y-3">
            {[
              {
                q: "How does the AI audit work?",
                a: "Our AI crawls your website and analyzes 100+ SEO factors to provide recommendations."
              },
              {
                q: "Is there a free trial?",
                a: "Yes! 14-day free trial with full access. No credit card required."
              },
              {
                q: "How often should I run audits?",
                a: "We recommend weekly audits to catch issues early and track improvements."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="glass-card p-4 group hover:neon-glow transition-all"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-cyan-400 mr-2 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold mb-1">{faq.q}</h3>
                    <p className="text-xs text-gray-400">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Smaller */}
      <section className="py-16 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="glass-card p-8 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Sparkles className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
            
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              <span className="gradient-text">Ready to Boost Your Rankings?</span>
            </h2>
            
            <p className="text-sm text-gray-400 mb-5">
              Start your free trial today. No credit card required.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/signup"
                className="group inline-flex items-center justify-center px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all text-sm"
              >
                Start Free Trial
                <ChevronRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/features"
                className="group inline-flex items-center justify-center px-5 py-2.5 bg-white/5 border border-white/10 text-white font-medium rounded-lg hover:bg-white/10 transition-all text-sm"
              >
                View Features
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;