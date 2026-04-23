import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Search, 
  Filter, 
  TrendingUp, 
  TrendingDown,
  BarChart,
  PieChart,
  Download,
  ChevronDown,
  Star,
  Target,
  Layers
} from 'lucide-react';

const KeywordAnalytics = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const keywords = [
    { keyword: 'ai seo tools', volume: '12.5K', difficulty: 65, cpc: '$4.50', competition: 'High', trend: 'up' },
    { keyword: 'seo automation', volume: '8.2K', difficulty: 45, cpc: '$3.20', competition: 'Medium', trend: 'up' },
    { keyword: 'website ranking', volume: '15.1K', difficulty: 70, cpc: '$5.80', competition: 'High', trend: 'down' },
    { keyword: 'seo optimizer', volume: '6.8K', difficulty: 35, cpc: '$2.90', competition: 'Low', trend: 'up' },
    { keyword: 'content optimization', volume: '9.3K', difficulty: 55, cpc: '$4.10', competition: 'Medium', trend: 'stable' },
    { keyword: 'technical seo', volume: '7.5K', difficulty: 60, cpc: '$3.80', competition: 'Medium', trend: 'up' },
    { keyword: 'local seo', volume: '22.1K', difficulty: 40, cpc: '$3.50', competition: 'High', trend: 'up' },
    { keyword: 'voice search seo', volume: '4.2K', difficulty: 30, cpc: '$2.40', competition: 'Low', trend: 'up' },
  ];

  const clusters = [
    { name: 'AI SEO', keywords: 45, volume: '125K', difficulty: 68 },
    { name: 'Technical SEO', keywords: 38, volume: '98K', difficulty: 72 },
    { name: 'Content Optimization', keywords: 52, volume: '156K', difficulty: 45 },
    { name: 'Local SEO', keywords: 29, volume: '87K', difficulty: 34 },
  ];

  const contentGaps = [
    { topic: 'AI in SEO', competitor: 'Competitor A', opportunity: 'High' },
    { topic: 'SEO automation tools', competitor: 'Competitor B', opportunity: 'Medium' },
    { topic: 'Voice search optimization', competitor: 'Competitor C', opportunity: 'High' },
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 particle-bg overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold mb-6">
              <span className="gradient-text">Keyword Analytics</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Discover high-value keywords, analyze competition, and find content opportunities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Bar */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="glass-card p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400/50 transition-colors"
                />
              </div>
              <div className="flex gap-4">
                <select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-400/50 transition-colors"
                >
                  <option value="all">All Keywords</option>
                  <option value="high">High Volume</option>
                  <option value="medium">Medium Volume</option>
                  <option value="low">Low Volume</option>
                </select>
                <button className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors">
                  <Filter className="w-5 h-5 text-gray-400" />
                </button>
                <button className="px-4 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Keywords Table */}
            <div className="lg:col-span-2">
              <motion.div 
                className="glass-card p-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-xl font-semibold mb-4">Keyword Suggestions</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-sm text-gray-400 border-b border-white/10">
                        <th className="pb-3">Keyword</th>
                        <th className="pb-3">Volume</th>
                        <th className="pb-3">Difficulty</th>
                        <th className="pb-3">CPC</th>
                        <th className="pb-3">Competition</th>
                        <th className="pb-3">Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      {keywords.map((kw, index) => (
                        <motion.tr
                          key={index}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 + index * 0.05 }}
                          className="border-b border-white/5 hover:bg-white/5 transition-colors"
                        >
                          <td className="py-3 font-medium">{kw.keyword}</td>
                          <td className="py-3">{kw.volume}</td>
                          <td className="py-3">
                            <div className="flex items-center">
                              <div className="w-16 h-2 bg-white/10 rounded-full overflow-hidden mr-2">
                                <div 
                                  className={`h-full ${
                                    kw.difficulty > 70 ? 'bg-red-400' :
                                    kw.difficulty > 50 ? 'bg-yellow-400' :
                                    'bg-green-400'
                                  }`}
                                  style={{ width: `${kw.difficulty}%` }}
                                />
                              </div>
                              <span>{kw.difficulty}%</span>
                            </div>
                          </td>
                          <td className="py-3">{kw.cpc}</td>
                          <td className="py-3">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              kw.competition === 'High' ? 'bg-red-400/20 text-red-400' :
                              kw.competition === 'Medium' ? 'bg-yellow-400/20 text-yellow-400' :
                              'bg-green-400/20 text-green-400'
                            }`}>
                              {kw.competition}
                            </span>
                          </td>
                          <td className="py-3">
                            {kw.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-400" />}
                            {kw.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-400" />}
                            {kw.trend === 'stable' && <BarChart className="w-4 h-4 text-yellow-400" />}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* Ranking Tracker */}
              <motion.div 
                className="glass-card p-6 mt-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h2 className="text-xl font-semibold mb-4">Ranking Tracker</h2>
                <div className="h-64 flex items-end justify-between">
                  {[2, 4, 3, 5, 7, 6, 8, 10, 9, 12].map((position, index) => (
                    <div key={index} className="w-12 text-center">
                      <motion.div
                        className="bg-gradient-to-t from-cyan-500 to-teal-500 rounded-t-lg"
                        initial={{ height: 0 }}
                        animate={{ height: `${(15 - position) * 8}px` }}
                        transition={{ delay: 0.5 + index * 0.05, duration: 0.5 }}
                      />
                      <span className="text-xs text-gray-400 mt-2 block">W{index + 1}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Keyword Clusters */}
              <motion.div 
                className="glass-card p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <Layers className="w-5 h-5 text-cyan-400 mr-2" />
                  Keyword Clusters
                </h2>
                <div className="space-y-4">
                  {clusters.map((cluster, index) => (
                    <div key={index} className="p-4 bg-white/5 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{cluster.name}</span>
                        <span className="text-sm text-gray-400">{cluster.keywords} keywords</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Volume: {cluster.volume}</span>
                        <div className="flex items-center">
                          <span className="mr-2">Difficulty:</span>
                          <div className="w-16 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${
                                cluster.difficulty > 70 ? 'bg-red-400' :
                                cluster.difficulty > 50 ? 'bg-yellow-400' :
                                'bg-green-400'
                              }`}
                              style={{ width: `${cluster.difficulty}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Content Gaps */}
              <motion.div 
                className="glass-card p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <Target className="w-5 h-5 text-cyan-400 mr-2" />
                  Content Gap Insights
                </h2>
                <div className="space-y-4">
                  {contentGaps.map((gap, index) => (
                    <div key={index} className="p-4 bg-white/5 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{gap.topic}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          gap.opportunity === 'High' ? 'bg-green-400/20 text-green-400' :
                          'bg-yellow-400/20 text-yellow-400'
                        }`}>
                          {gap.opportunity}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400">Ranking: {gap.competitor}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Stats */}
              <motion.div 
                className="glass-card p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-xl font-semibold mb-4">Quick Stats</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Keywords</span>
                    <span className="font-medium">2,847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Avg. Difficulty</span>
                    <span className="font-medium">52%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Top 10 Rankings</span>
                    <span className="font-medium">342</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">New Opportunities</span>
                    <span className="font-medium text-green-400">128</span>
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

export default KeywordAnalytics;