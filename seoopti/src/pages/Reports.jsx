import { motion } from 'framer-motion';
import { 
  Download, 
  FileText, 
  Calendar,
  TrendingUp,
  BarChart,
  PieChart,
  ChevronRight,
  Star,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Reports = () => {
  const reports = [
    { name: 'SEO Performance Report', date: '2024-01-15', type: 'PDF', size: '2.4 MB' },
    { name: 'Keyword Rankings Report', date: '2024-01-14', type: 'PDF', size: '1.8 MB' },
    { name: 'Technical Audit Report', date: '2024-01-13', type: 'PDF', size: '3.1 MB' },
    { name: 'Competitor Analysis', date: '2024-01-12', type: 'PDF', size: '2.2 MB' },
  ];

  const monthlyData = [
    { month: 'Oct', traffic: 45, keywords: 28, ranking: 65 },
    { month: 'Nov', traffic: 52, keywords: 34, ranking: 58 },
    { month: 'Dec', traffic: 48, keywords: 31, ranking: 62 },
    { month: 'Jan', traffic: 58, keywords: 39, ranking: 54 },
  ];

  const timeline = [
    { event: 'Initial SEO Audit', date: '2023-10-01', status: 'completed' },
    { event: 'Keyword Optimization', date: '2023-10-15', status: 'completed' },
    { event: 'Content Updates', date: '2023-11-01', status: 'completed' },
    { event: 'Technical Fixes', date: '2023-11-20', status: 'in-progress' },
    { event: 'Backlink Building', date: '2023-12-01', status: 'pending' },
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
              <span className="gradient-text">SEO Reports</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Download comprehensive SEO reports and track your progress over time
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Reports List */}
            <div className="lg:col-span-1">
              <motion.div 
                className="glass-card p-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <FileText className="w-5 h-5 text-cyan-400 mr-2" />
                  Available Reports
                </h2>
                <div className="space-y-4">
                  {reports.map((report, index) => (
                    <motion.div
                      key={index}
                      className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors group cursor-pointer"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{report.name}</span>
                        <Download className="w-4 h-4 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-400">
                        <span>{report.date}</span>
                        <span>{report.size}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <button className="w-full mt-4 px-4 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
                  Generate New Report
                </button>
              </motion.div>

              {/* Timeline */}
              <motion.div 
                className="glass-card p-6 mt-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <Clock className="w-5 h-5 text-cyan-400 mr-2" />
                  Improvement Timeline
                </h2>
                <div className="space-y-4">
                  {timeline.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className={`mt-1 w-2 h-2 rounded-full ${
                        item.status === 'completed' ? 'bg-green-400' :
                        item.status === 'in-progress' ? 'bg-yellow-400 animate-pulse' :
                        'bg-gray-400'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.event}</p>
                        <p className="text-xs text-gray-400">{item.date}</p>
                      </div>
                      {item.status === 'completed' && <CheckCircle className="w-4 h-4 text-green-400" />}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Charts and Progress */}
            <div className="lg:col-span-2 space-y-6">
              {/* Monthly Performance */}
              <motion.div 
                className="glass-card p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-xl font-semibold mb-6">Monthly Performance</h2>
                <div className="grid grid-cols-4 gap-4">
                  {monthlyData.map((data, index) => (
                    <div key={index} className="text-center">
                      <div className="text-sm text-gray-400 mb-2">{data.month}</div>
                      <div className="space-y-2">
                        <motion.div
                          className="h-24 bg-gradient-to-t from-cyan-500 to-teal-500 rounded-t-lg"
                          initial={{ height: 0 }}
                          animate={{ height: data.traffic }}
                          transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                        />
                        <div className="text-xs">
                          <div className="text-cyan-400">{data.traffic}K</div>
                          <div className="text-gray-400">Traffic</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Historical Progress */}
              <motion.div 
                className="glass-card p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-xl font-semibold mb-6">Historical Ranking Progress</h2>
                <div className="h-64 relative">
                  {/* Line Chart */}
                  <svg className="w-full h-full" viewBox="0 0 400 200">
                    {/* Grid lines */}
                    {[0, 1, 2, 3, 4].map((i) => (
                      <line
                        key={i}
                        x1="0"
                        y1={i * 40 + 20}
                        x2="400"
                        y2={i * 40 + 20}
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1"
                      />
                    ))}
                    
                    {/* Line */}
                    <motion.path
                      d="M 20,180 L 95,150 L 170,120 L 245,90 L 320,60 L 380,40"
                      stroke="url(#gradient)"
                      strokeWidth="3"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 2, delay: 0.5 }}
                    />
                    
                    {/* Data points */}
                    {[180, 150, 120, 90, 60, 40].map((y, i) => (
                      <motion.circle
                        key={i}
                        cx={i * 75 + 20}
                        cy={y}
                        r="4"
                        fill="#00ffff"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + i * 0.1 }}
                      />
                    ))}
                  </svg>
                </div>
                <div className="flex justify-between mt-4 text-sm text-gray-400">
                  <span>Oct</span>
                  <span>Nov</span>
                  <span>Dec</span>
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                </div>
              </motion.div>

              {/* Key Metrics */}
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="glass-card p-6 text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">+156%</div>
                  <p className="text-sm text-gray-400">Traffic Growth</p>
                </div>
                <div className="glass-card p-6 text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">+89%</div>
                  <p className="text-sm text-gray-400">Keyword Rankings</p>
                </div>
                <div className="glass-card p-6 text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">+234</div>
                  <p className="text-sm text-gray-400">New Backlinks</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reports;