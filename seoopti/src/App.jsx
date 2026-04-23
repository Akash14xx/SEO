// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Home from './pages/Home';
// import AIOptimizer from './pages/AIOptimizer';
// import Features from './pages/Features';
// import KeywordAnalytics from './pages/KeywordAnalytics';
// import Dashboard from './pages/Dashboard';
// import Reports from './pages/Reports';
// import About from './pages/About';
// import Login from './pages/Login';
// import Signup from './pages/Signup';

// function App() {
//   return (
//     <Router>
//       <div className="min-h-screen bg-dark-500 text-white">
//         <Navbar />
//         <AnimatePresence mode="wait">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/ai-optimizer" element={<AIOptimizer />} />
//             <Route path="/features" element={<Features />} />
//             <Route path="/keyword-analytics" element={<KeywordAnalytics />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/reports" element={<Reports />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/signup" element={<Signup />} />
//           </Routes>
//         </AnimatePresence>
//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;






import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageWrapper from './components/PageWrapper';
import Home from './pages/Home';
import AIOptimizer from './pages/AIOptimizer';
import Features from './pages/Features';
import KeywordAnalytics from './pages/KeywordAnalytics';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={
              <PageWrapper>
                <Home />
              </PageWrapper>
            } />
            <Route path="/ai-optimizer" element={
              <PageWrapper>
                <AIOptimizer />
              </PageWrapper>
            } />
            <Route path="/features" element={
              <PageWrapper>
                <Features />
              </PageWrapper>
            } />
            <Route path="/keyword-analytics" element={
              <PageWrapper>
                <KeywordAnalytics />
              </PageWrapper>
            } />
            <Route path="/dashboard" element={
              <PageWrapper>
                <Dashboard />
              </PageWrapper>
            } />
            <Route path="/reports" element={
              <PageWrapper>
                <Reports />
              </PageWrapper>
            } />
            <Route path="/about" element={
              <PageWrapper>
                <About />
              </PageWrapper>
            } />
            <Route path="/login" element={
              <PageWrapper>
                <Login />
              </PageWrapper>
            } />
            <Route path="/signup" element={
              <PageWrapper>
                <Signup />
              </PageWrapper>
            } />
          </Routes>
        </AnimatePresence>
        <Footer />
      </div>
    </Router>
  );
}

export default App;