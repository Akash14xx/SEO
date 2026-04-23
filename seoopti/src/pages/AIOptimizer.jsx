import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Zap, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  ArrowRight,
  TrendingUp,
  Search,
  FileText,
  Code,
  Settings,
  Eye,
  EyeOff,
  Sparkles
} from 'lucide-react';

const AIOptimizer = () => {
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [showFix, setShowFix] = useState(false);

  const issues = [
    {
      id: 1,
      type: 'critical',
      title: 'Missing Meta Descriptions',
      description: '5 pages missing meta descriptions',
      impact: 'high',
      fix: 'Add compelling meta descriptions with primary keywords for better CTR'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Slow Page Load Speed',
      description: '3 pages load slower than 3 seconds',
      impact: 'medium',
      fix: 'Optimize images, enable compression, and leverage browser caching'
    },
    {
      id: 3,
      type: 'info',
      title: 'Duplicate Title Tags',
      description: '2 pages have duplicate title tags',
      impact: 'low',
      fix: 'Create unique title tags for each page with targeted keywords'
    }
  ];

  const keywords = [
    { keyword: 'AI SEO tools', volume: '12k', difficulty: 65, suggestion: 'Target long-tail variations' },
    { keyword: 'SEO automation', volume: '8k', difficulty: 45, suggestion: 'Create comparison content' },
    { keyword: 'website ranking', volume: '15k', difficulty: 70, suggestion: 'Focus on specific niches' },
  ];

  const beforeAfter = {
    before: {
      title: "Welcome to our website | Home",
      description: "Welcome to our website. We offer great services.",
      h1: "Welcome",
      content: "This is our website. We have many services."
    },
    after: {
      title: "AI-Powered SEO Tools | Boost Your Rankings | SEOopti",
      description: "Discover the best AI-powered SEO tools to automatically improve your website ranking. Get instant insights and optimization suggestions.",
      h1: "Revolutionary AI SEO Platform",
      content: "Transform your SEO strategy with our advanced AI technology. Get real-time optimization suggestions, competitor insights, and automated fixes."
    }
  };

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 particle-bg overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse-slow" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-6">
              <span className="gradient-text">AI SEO Optimizer</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Let our AI detect and fix SEO issues automatically. Get real-time suggestions and implement fixes with one click.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Scanning Animation */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="glass-card p-8 relative overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent animate-scan" />
            <div className="relative flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-lg bg-cyan-400/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-cyan-400 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">AI Scanning in Progress</h3>
                  <p className="text-sm text-gray-400">Analyzing 100+ SEO factors...</p>
                </div>
              </div>
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-8 bg-cyan-400/50 rounded-full"
                    animate={{
                      height: [8, 24, 8],
                    }}
                    transition={{
                      duration: 1,
                      delay: i * 0.1,
                      repeat: Infinity,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Issues Panel */}
            <div className="lg:col-span-1">
              <motion.div 
                className="glass-card p-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
                  Priority Issues
                </h2>
                <div className="space-y-4">
                  {issues.map((issue) => (
                    <motion.div
                      key={issue.id}
                      className={`p-4 rounded-lg cursor-pointer transition-all ${
                        selectedIssue === issue.id 
                          ? 'bg-cyan-400/20 border border-cyan-400/50' 
                          : 'bg-white/5 hover:bg-white/10'
                      }`}
                      onClick={() => setSelectedIssue(issue.id)}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {issue.type === 'critical' && <XCircle className="w-4 h-4 text-red-400" />}
                          {issue.type === 'warning' && <AlertTriangle className="w-4 h-4 text-yellow-400" />}
                          {issue.type === 'info' && <CheckCircle className="w-4 h-4 text-green-400" />}
                          <span className="font-medium">{issue.title}</span>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          issue.impact === 'high' ? 'bg-red-400/20 text-red-400' :
                          issue.impact === 'medium' ? 'bg-yellow-400/20 text-yellow-400' :
                          'bg-green-400/20 text-green-400'
                        }`}>
                          {issue.impact}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mt-2">{issue.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* SEO Health Score */}
              <motion.div 
                className="glass-card p-6 mt-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-xl font-semibold mb-4">SEO Health Score</h2>
                <div className="relative w-32 h-32 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-white/10"
                    />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      initial={{ strokeDasharray: 352, strokeDashoffset: 352 }}
                      whileInView={{ strokeDashoffset: 105.6 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div>
                      <div className="text-3xl font-bold gradient-text">70</div>
                      <div className="text-xs text-gray-400">/100</div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">On-Page SEO</span>
                    <span className="text-green-400">85%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Technical SEO</span>
                    <span className="text-yellow-400">65%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Content Quality</span>
                    <span className="text-cyan-400">78%</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Suggestions & Preview */}
            <div className="lg:col-span-2">
              {/* Keyword Suggestions */}
              <motion.div 
                className="glass-card p-6 mb-6"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <Search className="w-5 h-5 text-cyan-400 mr-2" />
                  Keyword Optimization Suggestions
                </h2>
                <div className="space-y-4">
                  {keywords.map((kw, index) => (
                    <div key={index} className="p-4 bg-white/5 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{kw.keyword}</span>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-gray-400">Vol: {kw.volume}</span>
                          <div className="flex items-center">
                            <span className="text-sm mr-2">Diff:</span>
                            <div className="w-16 h-2 bg-white/10 rounded-full overflow-hidden">
                              <motion.div 
                                className="h-full bg-gradient-to-r from-cyan-400 to-teal-400"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${kw.difficulty}%` }}
                                viewport={{ once: true }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-cyan-400">{kw.suggestion}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Content Improvement */}
              <motion.div 
                className="glass-card p-6 mb-6"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <FileText className="w-5 h-5 text-cyan-400 mr-2" />
                  Content Improvement Suggestions
                </h2>
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Add more relevant keywords</span>
                      <span className="text-sm text-green-400">High Impact</span>
                    </div>
                    <p className="text-sm text-gray-400">Include keywords like "AI SEO", "automated optimization" in your content</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Improve readability</span>
                      <span className="text-sm text-yellow-400">Medium Impact</span>
                    </div>
                    <p className="text-sm text-gray-400">Use shorter sentences and break content into smaller paragraphs</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Add internal links</span>
                      <span className="text-sm text-cyan-400">Low Impact</span>
                    </div>
                    <p className="text-sm text-gray-400">Link to 3-5 related articles within your content</p>
                  </div>
                </div>
              </motion.div>

              {/* Before/After Preview */}
              <motion.div 
                className="glass-card p-6"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold flex items-center">
                    <Code className="w-5 h-5 text-cyan-400 mr-2" />
                    Auto SEO Fix Preview
                  </h2>
                  <button
                    onClick={() => setShowFix(!showFix)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Apply AI Fix</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <EyeOff className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-400">Before</span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Title Tag</div>
                        <div className="text-sm bg-red-400/10 p-2 rounded border border-red-400/30">
                          {beforeAfter.before.title}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Meta Description</div>
                        <div className="text-sm bg-red-400/10 p-2 rounded border border-red-400/30">
                          {beforeAfter.before.description}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <Eye className="w-4 h-4 text-green-400" />
                      <span className="text-sm font-medium text-green-400">After</span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Title Tag</div>
                        <div className="text-sm bg-green-400/10 p-2 rounded border border-green-400/30">
                          {beforeAfter.after.title}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Meta Description</div>
                        <div className="text-sm bg-green-400/10 p-2 rounded border border-green-400/30">
                          {beforeAfter.after.description}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIOptimizer;