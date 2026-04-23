import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  ArrowUp,
  ArrowDown,
  BarChart,
  PieChart,
  Calendar,
  Download,
  Settings,
  Zap
} from 'lucide-react';

const Dashboard = () => {
  const metrics = [
    { label: 'Total Keywords', value: '2,847', change: '+12.3%', icon: <Search className="w-5 h-5" />, color: 'cyan' },
    { label: 'Organic Traffic', value: '45.2K', change: '+23.1%', icon: <Users className="w-5 h-5" />, color: 'green' },
    { label: 'Avg. Position', value: '8.4', change: '+2.1', icon: <TrendingUp className="w-5 h-5" />, color: 'purple' },
    { label: 'CTR', value: '4.8%', change: '+0.7%', icon: <BarChart className="w-5 h-5" />, color: 'yellow' },
  ];

  const aiSuggestions = [
    { title: 'Optimize 5 pages for "AI SEO"', impact: 'high', type: 'content' },
    { title: 'Fix 3 broken backlinks', impact: 'critical', type: 'technical' },
    { title: 'Update meta descriptions for 12 pages', impact: 'medium', type: 'onpage' },
    { title: 'Add schema markup to blog posts', impact: 'low', type: 'technical' },
  ];

  const technicalIssues = [
    { issue: 'Slow page load (3 pages)', severity: 'high', status: 'open' },
    { issue: 'Missing alt tags (12 images)', severity: 'medium', status: 'in-progress' },
    { issue: 'Duplicate content (2 pages)', severity: 'high', status: 'open' },
    { issue: 'Broken links (5 links)', severity: 'critical', status: 'fixed' },
  ];

  const competitors = [
    { name: 'Competitor A', keywords: '3.2K', traffic: '52K', position: '5.2' },
    { name: 'Competitor B', keywords: '2.8K', traffic: '41K', position: '7.8' },
    { name: 'Your Site', keywords: '2.4K', traffic: '38K', position: '8.4', isUser: true },
    { name: 'Competitor C', keywords: '1.9K', traffic: '29K', position: '10.2' },
  ];

  return (
    <div className="pt-16 min-h-screen bg-dark-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="flex justify-between items-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <Calendar className="w-5 h-5 text-gray-400" />
            </button>
            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <Download className="w-5 h-5 text-gray-400" />
            </button>
            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <Settings className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </motion.div>

        {/* SEO Score Meter */}
        <motion.div 
          className="glass-card p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h2 className="text-xl font-semibold mb-2">Overall SEO Health</h2>
              <p className="text-gray-400">Your site is performing well, but there's room for improvement</p>
            </div>
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-white/10"
                />
                <motion.circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: 440, strokeDashoffset: 440 }}
                  animate={{ strokeDashoffset: 132 }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">70</div>
                  <div className="text-sm text-gray-400">SEO Score</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg bg-${metric.color}-400/20 flex items-center justify-center`}>
                  <div className={`text-${metric.color}-400`}>{metric.icon}</div>
                </div>
                <span className={`text-sm ${
                  metric.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
                }`}>
                  {metric.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-1">{metric.value}</h3>
              <p className="text-sm text-gray-400">{metric.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - AI Suggestions & Traffic Graph */}
          <div className="lg:col-span-2 space-y-8">
            {/* Traffic Graph */}
            <motion.div 
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Traffic Analytics</h2>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-sm rounded-lg bg-cyan-400/20 text-cyan-400">Week</button>
                  <button className="px-3 py-1 text-sm rounded-lg bg-white/5 text-gray-400 hover:bg-white/10">Month</button>
                  <button className="px-3 py-1 text-sm rounded-lg bg-white/5 text-gray-400 hover:bg-white/10">Year</button>
                </div>
              </div>
              <div className="h-64 flex items-end justify-between">
                {[65, 45, 75, 55, 85, 70, 60].map((height, index) => (
                  <motion.div
                    key={index}
                    className="w-12 bg-gradient-to-t from-cyan-500 to-teal-500 rounded-t-lg"
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-4 text-sm text-gray-400">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </motion.div>

            {/* AI Suggestions Panel */}
            <motion.div 
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Zap className="w-5 h-5 text-cyan-400 mr-2" />
                AI Suggestions
              </h2>
              <div className="space-y-3">
                {aiSuggestions.map((suggestion, index) => (
                  <div key={index} className="p-4 bg-white/5 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {suggestion.impact === 'critical' && <XCircle className="w-4 h-4 text-red-400" />}
                      {suggestion.impact === 'high' && <AlertTriangle className="w-4 h-4 text-yellow-400" />}
                      {suggestion.impact === 'medium' && <CheckCircle className="w-4 h-4 text-green-400" />}
                      {suggestion.impact === 'low' && <CheckCircle className="w-4 h-4 text-cyan-400" />}
                      <span>{suggestion.title}</span>
                    </div>
                    <button className="text-sm text-cyan-400 hover:text-cyan-300">Fix</button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Issues & Competitors */}
          <div className="space-y-8">
            {/* Technical Issues */}
            <motion.div 
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-xl font-semibold mb-4">Technical Issues</h2>
              <div className="space-y-3">
                {technicalIssues.map((issue, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div>
                      <p className="text-sm font-medium">{issue.issue}</p>
                      <span className={`text-xs ${
                        issue.severity === 'critical' ? 'text-red-400' :
                        issue.severity === 'high' ? 'text-yellow-400' :
                        'text-green-400'
                      }`}>
                        {issue.severity}
                      </span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      issue.status === 'open' ? 'bg-red-400/20 text-red-400' :
                      issue.status === 'in-progress' ? 'bg-yellow-400/20 text-yellow-400' :
                      'bg-green-400/20 text-green-400'
                    }`}>
                      {issue.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Competitor Comparison */}
            <motion.div 
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="text-xl font-semibold mb-4">Competitors</h2>
              <div className="space-y-3">
                {competitors.map((comp, index) => (
                  <div key={index} className={`p-3 rounded-lg ${
                    comp.isUser ? 'bg-cyan-400/20 border border-cyan-400/50' : 'bg-white/5'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{comp.name}</span>
                      {comp.isUser && <span className="text-xs text-cyan-400">You</span>}
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-gray-400">Keywords</span>
                        <p className="font-medium">{comp.keywords}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Traffic</span>
                        <p className="font-medium">{comp.traffic}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Position</span>
                        <p className="font-medium">{comp.position}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Growth Forecast */}
            <motion.div 
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h2 className="text-xl font-semibold mb-4">Growth Forecast</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Next Month</span>
                    <span className="text-green-400">+15.3%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-cyan-400 to-teal-400"
                      initial={{ width: 0 }}
                      animate={{ width: '65%' }}
                      transition={{ delay: 0.8, duration: 1 }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Next Quarter</span>
                    <span className="text-green-400">+42.7%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-cyan-400 to-teal-400"
                      initial={{ width: 0 }}
                      animate={{ width: '78%' }}
                      transition={{ delay: 0.9, duration: 1 }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Next Year</span>
                    <span className="text-green-400">+156.2%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-cyan-400 to-teal-400"
                      initial={{ width: 0 }}
                      animate={{ width: '92%' }}
                      transition={{ delay: 1.0, duration: 1 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;